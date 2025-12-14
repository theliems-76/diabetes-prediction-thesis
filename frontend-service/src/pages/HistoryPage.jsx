import React, { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import HistoryChart from '../components/HistoryChart';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await axiosClient.get('/metrics');
                setHistory(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="page-card">
            <h2 className="page-title">Lịch sử theo dõi sức khỏe</h2>
            
            {history.length > 0 ? (
                <>
                    <HistoryChart data={history} />
                    <div style={{marginTop: '30px'}}>
                        <table style={{width: '100%', borderCollapse: 'collapse'}}>
                            <thead>
                                <tr style={{background: '#f1f5f9', textAlign: 'left'}}>
                                    <th style={{padding: '10px'}}>Ngày giờ</th>
                                    <th>Glucose</th>
                                    <th>BMI</th>
                                    <th>Kết quả</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.map(item => (
                                    <tr key={item.metric_id} style={{borderBottom: '1px solid #e2e8f0'}}>
                                        <td style={{padding: '10px'}}>{new Date(item.recorded_at).toLocaleString()}</td>
                                        <td>{item.glucose}</td>
                                        <td>{item.bmi}</td>
                                        <td style={{color: item.prediction_result ? 'red' : 'green', fontWeight: 'bold'}}>
                                            {item.prediction_result ? 'Nguy cơ' : 'An toàn'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            ) : (
                <p>Chưa có dữ liệu lịch sử.</p>
            )}
        </div>
    );
};
export default HistoryPage;