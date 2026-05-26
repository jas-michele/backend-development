const express = require('express');
const app = express();

require('./config/connectionDb');
require('dotenv').config();

const PORT = process.env.PORT
app.use(express.json());


app.get('/', (req, res) => {
    res.send("Testing...")
});

app.listen(PORT, () => {
    console.log(`Running on localhost: ${PORT}`)
});