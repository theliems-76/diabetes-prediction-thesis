import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import moment from 'moment';

const HistoryChart = ({ data }) => {
    // Chuẩn bị dữ liệu cho biểu đồ (đảo ngược để cũ nhất bên trái)
    const chartData = [...data].reverse().map(item => ({
        date: moment(item.recorded_at).format('DD/MM HH:mm'),
        Glucose: item.glucose,
        BMI: item.bmi,
        Risk: item.prediction_result // 1 là cao, 0 là thấp
    }));

    return (
        <div style={{ height: '300px', marginTop: '20px', background: '#fff', padding: '10px' }}>
            <h4>📈 Biểu đồ theo dõi sức khỏe</h4>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="Glucose" stroke="#8884d8" activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="BMI" stroke="#82ca9d" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default HistoryChart;