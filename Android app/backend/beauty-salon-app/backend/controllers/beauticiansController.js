const Beautician = require('../models/Beautician');

exports.getBeauticians = async (req, res) => {
    try {
        const beauticians = await Beautician.find({ available: true }).sort({ rating: -1 });
        res.json({
            success: true,
            count: beauticians.length,
            beauticians,
            message: 'Beauticians fetched successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.getBeautician = async (req, res) => {
    try {
        const beautician = await Beautician.findById(req.params.id);
        if (!beautician) {
            return res.status(404).json({ 
                message: 'Beautician not found',
                success: false 
            });
        }
        res.json({
            success: true,
            beautician,
            message: 'Beautician fetched successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.addBeautician = async (req, res) => {
    try {
        const { name, phone, specialization, experience, email } = req.body;

        if (!name || !phone) {
            return res.status(400).json({ 
                message: 'Name and phone are required',
                success: false 
            });
        }

        const beautician = new Beautician({
            name,
            phone,
            email,
            specialization: specialization || [],
            experience
        });

        await beautician.save();
        res.status(201).json({
            success: true,
            beautician,
            message: 'Beautician added successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};
