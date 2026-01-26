const express = require('express');
const router = express.Router();
const passwordController = require('../controllers/passwordController');

router.post('/forgotpassword', passwordController.forgotPassword);

//const passwordController = require('../controllers/passwordController');

router.get('/resetpassword/:id', passwordController.resetPasswordPage);
router.post('/resetpassword', passwordController.updatePassword);


module.exports = router;
