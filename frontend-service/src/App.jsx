import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PredictionPage from './pages/PredictionPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';
import MainLayout from './components/MainLayout'; // Import Layout
import { ToastContainer } from 'react-toastify';
import PatientsPage from './pages/doctor/PatientsPage';
import 'react-toastify/dist/ReactToastify.css';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <BrowserRouter>
            <ToastContainer position="top-right" autoClose={3000} />
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Route dành cho người dùng đã đăng nhập */}
                <Route path="/dashboard" element={<PrivateRoute><MainLayout /></PrivateRoute>}>
                    {/* Khi vào /dashboard thì tự động vào trang predict */}
                    <Route index element={<Navigate to="predict" />} />
                    
                    <Route path="predict" element={<PredictionPage />} />
                    <Route path="history" element={<HistoryPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                     {/* Route cho Bác sĩ */}
                    <Route path="doctor/patients" element={<PatientsPage />} />
                </Route>

                {/* Redirect mặc định */}
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;