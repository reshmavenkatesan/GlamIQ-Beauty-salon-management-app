const Appointment = require('../models/Appointment');
const Service = require('../models/Service');
const Beautician = require('../models/Beautician');

exports.bookAppointment = async (req, res) => {
    try {
        const { serviceId, beauticiandId, date, time, notes } = req.body;
        const userId = req.userId;

        if (!serviceId || !beauticiandId || !date || !time) {
            return res.status(400).json({ 
                message: 'All fields are required',
                success: false 
            });
        }

        const service = await Service.findById(serviceId);
        const beautician = await Beautician.findById(beauticiandId);

        if (!service || !beautician) {
            return res.status(404).json({ 
                message: 'Service or Beautician not found',
                success: false 
            });
        }

        const existingAppointment = await Appointment.findOne({
            beauticiandId,
            date,
            time,
            status: { $in: ['confirmed', 'pending'] }
        });

        if (existingAppointment) {
            return res.status(400).json({ 
                message: 'This time slot is already booked',
                success: false 
            });
        }

        const appointment = new Appointment({
            userId,
            serviceId,
            beauticiandId,
            date,
            time,
            notes,
            status: 'pending'
        });

        await appointment.save();

        const populatedAppointment = await Appointment.findById(appointment._id)
            .populate('serviceId', 'name price')
            .populate('beauticiandId', 'name');

        res.status(201).json({
            success: true,
            appointment: populatedAppointment,
            message: 'Appointment booked successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.getUserAppointments = async (req, res) => {
    try {
        const userId = req.params.userId;

        const appointments = await Appointment.find({ userId })
            .populate('serviceId', 'name price duration')
            .populate('beauticiandId', 'name rating')
            .sort({ date: -1 });

        const result = appointments.map(apt => ({
            id: apt._id,
            userId: apt.userId,
            serviceId: apt.serviceId._id,
            beauticiandId: apt.beauticiandId._id,
            date: apt.date,
            time: apt.time,
            status: apt.status,
            serviceName: apt.serviceId.name,
            beauticiandName: apt.beauticiandId.name
        }));

        res.json({
            success: true,
            count: result.length,
            appointments: result,
            message: 'User appointments fetched successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('userId', 'name email phone')
            .populate('serviceId', 'name price')
            .populate('beauticiandId', 'name')
            .sort({ date: -1 });

        res.json({
            success: true,
            count: appointments.length,
            appointments,
            message: 'All appointments fetched successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: 'cancelled', updatedAt: Date.now() },
            { new: true }
        );

        if (!appointment) {
            return res.status(404).json({ 
                message: 'Appointment not found',
                success: false 
            });
        }

        res.json({ 
            success: true,
            appointment,
            message: 'Appointment cancelled successfully' 
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};
