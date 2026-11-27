
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectdb = require('./db/db');
const Routes = require('./routes/urlRoute');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
connectdb();
app.get('/', (req, res) => {
    res.send('Server is working');
});

app.use('/scan', Routes);


        app.listen(PORT,'0.0.0.0' ,() => {
            console.log(`Server is running on port ${PORT}`);
        });



