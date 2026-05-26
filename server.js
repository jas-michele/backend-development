const express = require('express');
const app = express();

require('./config/connectionDb');
require('dotenv').config();

const PORT = process.env.PORT
const userRoutes = require('./routes/api/userRoutes');
const projRoutes = require('./routes/api/projectRoutes');
const taskRoutes = require('./routes/api/taskRoutes');

app.use(express.json());


app.use('/api/users', userRoutes);
app.use('/api/projects', projRoutes)
app.use('/api/projects', taskRoutes);

app.listen(PORT, () => {
    console.log(`Running on localhost: ${PORT}`)
});