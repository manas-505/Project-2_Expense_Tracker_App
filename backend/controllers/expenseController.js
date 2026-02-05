const Expense = require('../models/Expense');
const sequelize = require('../config/database');


// ADD EXPENSE
exports.addExpense = async (req, res) => {
    const t = await sequelize.transaction(); // START TRANSACTION

    try {
        const { amount, description, category } = req.body;

        const expense = await Expense.create({
                amount,
                description,
                category,
                UserId: req.user.userId
            },{ transaction: t }
        );
        await t.commit(); //  SUCCESS
        res.status(201).json({ expense });

    } catch (error) {
        await t.rollback(); //  FAILURE
        console.error('Error adding expense:', error);
        res.status(500).json({ message: 'Server error while adding expense' });
    }
};


// GET ONLY LOGGED-IN USER EXPENSES
exports.getExpenses = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const offset = (page - 1) * limit;

        const { count, rows } = await Expense.findAndCountAll({
            where: { UserId: req.user.userId },
            limit: limit,
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        const totalPages = Math.ceil(count / limit);

        res.status(200).json({
            expenses: rows,
            currentPage: page,
            totalPages: totalPages,
            totalExpenses: count
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching expenses' });
    }
};



// DELETE ONLY OWN EXPENSE
exports.deleteExpense = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const expense = await Expense.findOne({
            where: {
                id: req.params.id,
                UserId: req.user.userId
            },
            transaction: t
        });

        if (!expense) {
            await t.rollback();
            return res.status(403).json({ message: 'Not authorized' });
        }

        await expense.destroy({ transaction: t });

        await t.commit();
        res.status(200).json({ message: 'Expense deleted' });

    } catch (error) {
        await t.rollback();
        console.error('Error deleting expense:', error);
        res.status(500).json({ message: 'Server error while deleting expense' });
    }
};
