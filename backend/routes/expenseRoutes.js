const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const auth = require('../middleware/auth');

router.post('/add', auth, expenseController.addExpense);
router.get('/get', auth, expenseController.getExpenses);
router.delete('/delete/:id', auth, expenseController.deleteExpense);

module.exports = router;
