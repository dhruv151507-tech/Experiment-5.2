const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
connectDB();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/', studentRoutes);

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
