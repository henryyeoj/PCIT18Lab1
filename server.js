const express = require('express');
const app = express();


let students = [
    { id: 1, firstname: 'Henry', lastname: 'Dela Cruz', course: 'BSIT', year_level: 2, section: 'A', gender: 'Male' },
    { id: 2, firstname: 'Angela', lastname: 'Reyes', course: 'BSCS', year_level: 3, section: 'B', gender: 'Female' },
    { id: 3, firstname: 'Luis', lastname: 'Torres', course: 'BSIS', year_level: 1, section: 'A', gender: 'Male' }
];

const studentRoutes = require('./routes/student');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());
app.use(logger);

app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Express');
});

app.use((req, res) => {
    res.status(404).json({
        message: 'Route Not Found'
    });
});     
  
 

app.use(errorHandler);




app.listen(3000, () => {
  console.log('Server running in port 3000');
});