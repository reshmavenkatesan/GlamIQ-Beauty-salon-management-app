const Service = require('../models/Service');

exports.getServices = async (req, res) => {
    try {
        const { category } = req.query;
        let query = { available: true };

        if (category) {
            query.category = category;
        }

        const services = await Service.find(query).sort({ createdAt: -1 });
        res.json({
            success: true,
            count: services.length,
            services,
            message: 'Services fetched successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.addService = async (req, res) => {
    try {
        const { name, description, price, duration, category } = req.body;

        if (!name || !price || !duration) {
            return res.status(400).json({ 
                message: 'Name, price, and duration are required',
                success: false 
            });
        }

        const service = new Service({
            name,
            description,
            price,
            duration,
            category: category || 'Other'
        });

        await service.save();
        res.status(201).json({
            success: true,
            service,
            message: 'Service added successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.deleteService = async (req, res) => {
    try {
        const service = await Service.findByIdAndDelete(req.params.id);
        
        if (!service) {
            return res.status(404).json({ 
                message: 'Service not found',
                success: false 
            });
        }

        res.json({ 
            success: true,
            message: 'Service deleted successfully' 
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};