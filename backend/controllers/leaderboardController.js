const User = require('../models/User');
const Expense = require('../models/Expense');
const sequelize = require('../config/database');

exports.getLeaderboard = async (req, res) => {
    try {
        // only premium users
        // if (!req.user.isPremium) {
        //     return res.status(403).json({ message: 'Premium users only' });
        // }

        const leaderboard = await User.findAll({
            attributes: [
                'name',
                [sequelize.fn('SUM', sequelize.col('Expenses.amount')), 'totalExpense']
            ],
            include: [{
                model: Expense,
                attributes: []
            }],
            group: ['User.id'],
            order: [[sequelize.literal('totalExpense'), 'DESC']]
        });

        res.json({ leaderboard });

    } catch (err) {
        res.status(500).json({ message: 'Failed to load leaderboard' });
    }
};
