# ml-service/main.py

import uvicorn
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np
import warnings

# Tắt cảnh báo để log sạch hơn
warnings.filterwarnings('ignore')

# --- CẤU HÌNH ---
# Đảm bảo bạn đã tạo thư mục models và bỏ 2 file joblib vào đó
MODEL_PATH = "models/diabetes_ensemble_model_final.joblib"
SCALER_PATH = "models/power_scaler_final.joblib"

# THAY CON SỐ NÀY BẰNG KẾT QUẢ BẠN THẤY TRÊN COLAB
OPTIMAL_THRESHOLD = 0.4768 

# --- KHỞI TẠO APP ---
app = FastAPI(
    title="Diabetes Prediction API",
    description="API dự đoán nguy cơ tiểu đường sử dụng mô hình Voting (LGBM + KNN)",
    version="1.0.0"
)

# Biến toàn cục để lưu model
model = None
scaler = None

@app.on_event("startup")
def load_artifacts():
    global model, scaler
    try:
        model = joblib.load(MODEL_PATH)
        scaler = joblib.load(SCALER_PATH)
        print("✅ [SYSTEM] Đã tải Model và Scaler thành công!")
    except Exception as e:
        print(f"❌ [ERROR] Không thể tải file model/scaler: {e}")
        print("   --> Hãy chắc chắn bạn đã copy file vào thư mục 'models/'")

# --- ĐỊNH NGHĨA INPUT DATA ---
class HealthData(BaseModel):
    Pregnancies: float
    Glucose: float
    BloodPressure: float
    SkinThickness: float
    Insulin: float
    BMI: float
    DiabetesPedigreeFunction: float
    Age: float

# --- HÀM FEATURE ENGINEERING (Tái tạo logic trong Notebook) ---
def preprocess_input(data: pd.DataFrame) -> pd.DataFrame:
    df = data.copy()
    
    # Tạo các đặc trưng mới (Logic y hệt trong Colab Cell 11)
    # 1. Glucose & Age
    df['N1_Glucose_Age'] = np.where((df['Age'] <= 30) & (df['Glucose'] <= 120), 1, 0)
    # 2. BMI
    df['N2_BMI_Normal'] = np.where(df['BMI'] <= 30, 1, 0)
    # 3. Pregnancies & Age
    df['N3_Pregnancies_Age'] = np.where((df['Age'] <= 30) & (df['Pregnancies'] <= 6), 1, 0)
    # 4. Glucose & BP
    df['N4_Glucose_BP'] = np.where((df['Glucose'] <= 105) & (df['BloodPressure'] <= 80), 1, 0)
    # 5. SkinThickness
    df['N5_SkinThickness_Low'] = np.where(df['SkinThickness'] <= 20, 1, 0)
    # 6. BMI & SkinThickness
    df['N6_BMI_Skin'] = np.where((df['BMI'] < 30) & (df['SkinThickness'] <= 20), 1, 0)
    # 7. Glucose & BMI
    df['N7_Glucose_BMI'] = np.where((df['Glucose'] <= 105) & (df['BMI'] <= 30), 1, 0)
    # 9. Insulin
    df['N9_Insulin_Low'] = np.where(df['Insulin'] < 200, 1, 0)
    # 10. BP
    df['N10_BP_Low'] = np.where(df['BloodPressure'] < 80, 1, 0)
    
    # Các đặc trưng tương tác
    df['N0_BMI_Skin_Interaction'] = df['BMI'] * df['SkinThickness']
    df['N8_Preg_Age_Ratio'] = df['Pregnancies'] / df['Age']
    df['N13_Glucose_DPF_Ratio'] = df['Glucose'] / df['DiabetesPedigreeFunction']

    # Xử lý vô cực và NaN (nếu có phép chia cho 0)
    df.replace([np.inf, -np.inf], 0, inplace=True)
    df.fillna(0, inplace=True)
    
    return df

# --- API PREDICT ---
@app.post("/predict")
def predict_diabetes(input_data: HealthData):
    if not model or not scaler:
        raise HTTPException(status_code=500, detail="Model chưa được tải.")

    try:
        # 1. Chuyển input thành DataFrame
        # input_data.dict() trả về dictionary
        df = pd.DataFrame([input_data.dict()])

        # 2. Tạo đặc trưng mới (Feature Engineering)
        df_processed = preprocess_input(df)

        # 3. Sắp xếp cột ĐÚNG THỨ TỰ lúc train (Rất quan trọng)
        # Đây là danh sách cột cuối cùng sau khi xử lý trong notebook
        expected_cols = [
            'Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 
            'BMI', 'DiabetesPedigreeFunction', 'Age', 
            'N1_Glucose_Age', 'N2_BMI_Normal', 'N3_Pregnancies_Age', 'N4_Glucose_BP', 
            'N5_SkinThickness_Low', 'N6_BMI_Skin', 'N7_Glucose_BMI', 'N9_Insulin_Low', 
            'N10_BP_Low', 'N0_BMI_Skin_Interaction', 'N8_Preg_Age_Ratio', 'N13_Glucose_DPF_Ratio'
        ]
        
        # Lọc và sắp xếp lại cột
        df_final = df_processed[expected_cols]

        # 4. Chuẩn hóa dữ liệu (dùng PowerTransformer đã load)
        data_scaled = scaler.transform(df_final)

        # 5. Dự đoán
        # Lấy xác suất của lớp 1 (bị bệnh)
        prob = model.predict_proba(data_scaled)[0][1]
        
        # So sánh với ngưỡng tối ưu
        result = 1 if prob >= OPTIMAL_THRESHOLD else 0

        return {
            "status": "success",
            "prediction": int(result),
            "probability": round(float(prob), 4),
            "message": "Nguy cơ CAO" if result == 1 else "Nguy cơ THẤP"
        }

    except Exception as e:
        return {"status": "error", "detail": str(e)}

# Chạy server nếu file được execute trực tiếp
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)