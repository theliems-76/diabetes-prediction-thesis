const { User, HealthMetric, Role } = require('../models');

exports.getAllPatients = async (req, res) => {
    try {
        const patients = await User.findAll({
            include: [{
                model: Role,
                as: 'roles',
                where: { role_name: 'PATIENT' },
                attributes: []
            }],
            attributes: ['user_id', 'full_name', 'email', 'age', 'avatar']
        });
        // Map lại avatar url nếu có
        const result = patients.map(p => {
            const json = p.toJSON();
            if (json.avatar) json.avatar = `${req.protocol}://${req.get('host')}/uploads/${json.avatar}`;
            return json;
        });
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi server' });
    }
};

exports.getPatientHistory = async (req, res) => {
    try {
        const { id } = req.params; // Lấy ID bệnh nhân từ URL
        
        // Lấy thông tin bệnh nhân
        const patient = await User.findByPk(id, {
            attributes: ['user_id', 'full_name', 'email', 'age', 'avatar']
        });

        if (!patient) return res.status(404).json({ error: 'Không tìm thấy bệnh nhân' });

        // Lấy lịch sử đo
        const history = await HealthMetric.findAll({
            where: { user_id: id },
            order: [['recorded_at', 'DESC']]
        });

        const patientData = patient.toJSON();
        if (patientData.avatar) patientData.avatar = `${req.protocol}://${req.get('host')}/uploads/${patientData.avatar}`;

        res.json({ patient: patientData, history });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi server' });
    }
};