const User = require('../models/User');
const ForgotPasswordRequest = require('../models/ForgotPasswordRequest');
const emailService = require('../services/emailService');
const bcrypt = require('bcrypt');

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const request = await ForgotPasswordRequest.create({
            UserId: user.id
        });

        const resetLink = `http://localhost:3000/password/resetpassword/${request.id}`;

        // send mail (or console log if mail not working)
        await emailService.sendMail(email, resetLink);

        res.json({ message: 'Reset password link sent' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Something went wrong' });
    }
};


exports.resetPasswordPage = async (req, res) => {
    const request = await ForgotPasswordRequest.findOne({
        where: {
            id: req.params.id,
            isActive: true
        }
    });

    if (!request) {
        return res.status(400).send('<h2>Link expired</h2>');
    }

    res.send(`
        <form action="/password/resetpassword" method="POST">
            <input type="hidden" name="id" value="${request.id}" />
            <input type="password" name="password" placeholder="New password" required />
            <button type="submit">Reset Password</button>
        </form>
    `);
};




exports.updatePassword = async (req, res) => {
    try {
        const { id, password } = req.body;

        const request = await ForgotPasswordRequest.findOne({
            where: { id, isActive: true }
        });

        if (!request) {
            return res.status(400).send('Invalid request');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.update(
            { password: hashedPassword },
            { where: { id: request.UserId } }
        );

        request.isActive = false;
        await request.save();

        res.send('<h3>Password updated successfully</h3>');

    } catch (err) {
        console.error(err);
        res.status(500).send('Error resetting password');
    }
};
