require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const cors = require('cors');
const router = require('./router/index');
const errorMiddleware = require('./middlewares/error-middleware');
const helmet = require('helmet');
const morgan = require('morgan');

const PORT = process.env.PORT || 8000;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use(morgan('combined'));

app.use(cors({
    credentials: true,
    origin: process.env.CLIENT_URL
}));

app.use('/', router);
app.use(errorMiddleware);

const start = async () => {
    try {
        await mongoose.connect(process.env.DB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (e) {
        console.error('Database connection error:', e);
    }
};

start();

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Connection error:'));
db.once('open', () => {
    console.log('Connected to MongoDB!');
});
