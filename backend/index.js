const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const quizRoutes = require('./routes/quizzes'); // quiz routes
const progressRoutes = require('./routes/progress'); //

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/auth', authRoutes);
app.use('/courses', courseRoutes);
app.use('/quizzes', quizRoutes); // 
app.use('/progress', progressRoutes); // 

app.get('/', (req, res) => {
  res.send('Backend is working!');
});

// Start server
app.listen(5000, () => console.log('Server running on http://localhost:5000'));
