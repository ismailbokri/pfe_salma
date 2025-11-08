const express = require('express');
const app = express();
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log('DB Connected'))
    .catch(err => console.log(`DB connection error: ${err.message}`));

mongoose.connection.on('error', err => {
    console.log(`DB connection error: ${err.message}`);
});

// 🔥 FIX: Add proper body parsing middleware
app.use(morgan('dev'));
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // 🔥 ADD THIS for form data
app.use(cookieParser());
app.use(cors());

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

app.use('/auth', authRoutes);
app.use('/user', userRoutes);

// 🔥 ADD a simple test route to verify server is working
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!' });
});

app.use(function (err, req, res, next) {
    if (err.name === 'UnauthorizedError') {
        res.status(401).json({ error: 'Unauthorized!' });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`A Node Js API is listening on port: ${port}`);
});