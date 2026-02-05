const express = require('express');
require("dotenv").config();
const path = require("path");


const bodyParser = require('body-parser');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const { sequelize } = require('./models');
const app = express();
const leaderboardRoutes = require('./routes/leaderboardRoutes');
const aiRoutes = require("./routes/aiRoutes");
const passwordRoutes = require('./routes/passwordRoutes');


app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());

app.use("/ai", aiRoutes);
app.use('/user', userRoutes);
app.use('/expense', expenseRoutes);

app.use(express.static(path.join(__dirname, '../frontend')));


app.use('/payment', paymentRoutes);
app.use('/user', leaderboardRoutes);
app.use('/password', passwordRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
