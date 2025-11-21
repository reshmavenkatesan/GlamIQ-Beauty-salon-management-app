const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.register = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({ 
                message: 'Please provide all required fields',
                success: false 
            });
        }

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ 
                message: 'User already exists with this email',
                success: false 
            });
        }

        user = new User({ name, email, phone, password, role: 'user' });
        await user.save();

        const token = generateToken(user._id);
        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            },
            message: 'User registered successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ 
                message: 'Email and password are required',
                success: false 
            });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ 
                message: 'Invalid credentials',
                success: false 
            });
        }

        const isPasswordMatch = await user.comparePassword(password);
        if (!isPasswordMatch) {
            return res.status(401).json({ 
                message: 'Invalid credentials',
                success: false 
            });
        }

        const token = generateToken(user._id);
        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            },
            message: 'Login successful'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ 
                message: 'User not found',
                success: false 
            });
        }
        res.json({
            success: true,
            user,
            message: 'Profile fetched successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};

exports.updateUserProfile = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;
        
        const user = await User.findByIdAndUpdate(
            req.userId,
            { name, email, phone, address, updatedAt: Date.now() },
            { new: true, runValidators: true }
        );
        
        res.json({
            success: true,
            user,
            message: 'Profile updated successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            message: error.message,
            success: false 
        });
    }
};
