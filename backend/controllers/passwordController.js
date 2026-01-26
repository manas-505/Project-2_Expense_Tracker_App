const User = require('../models/User');
const emailService = require('../services/emailService');

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        await emailService.sendMail(email);

        res.status(200).json({ message: 'Mail sent successfully' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error sending email' });
    }
};
