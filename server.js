const express = require('express');
const app = express();

require('./config/connectionDb');
require('dotenv').config();

const PORT = process.env.PORT
const userRoutes = require('./routes/api/userRoutes');

app.use(express.json());


app.use('/api/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Running on localhost: ${PORT}`)
});