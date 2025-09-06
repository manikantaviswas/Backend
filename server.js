const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const studentRoutes = require('./routes');


const app = express();
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true
}));


app.use(express.json());

mongoose.connect('mongodb+srv://madhankarnekota:madhan111@cluster1.tqdy3xk.mongodb.net/studentHubDB?retryWrites=true&w=majority&appName=Cluster1')
  .then(() => console.log(' MongoDB Connected..'))
  .catch(err => console.log(' MongoDB Connection Error:', err));

app.use('/api', studentRoutes);

app.get('/', (req, res) => {
  res.send('Students Hub API is running...');
});

app.listen(4000, () => console.log('Server started on port 4000...'));
