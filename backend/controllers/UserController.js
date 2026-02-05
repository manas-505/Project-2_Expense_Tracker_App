const bcrypt=require('bcrypt');
const User = require('../models/User');
const jwt = require('jsonwebtoken'); //for login use

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        //  HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({ message: 'User registered successfully' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Signup failed' });
    }
};






exports.login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ message: 'User not authorized' });
    }


    const token = jwt.sign(
            { userId: user.id, isPremium: user.isPremium },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
    );


    res.status(200).json({
        message: 'User login successful',
        token: token
    });
};


