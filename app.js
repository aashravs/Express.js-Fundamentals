const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    res.send('welcome to greenfield community center!');
});
app.get('/events', (req, res) => {
  const events = [
    'Yoga Class - Monday 7pm',
    'Gardening Workshop - Wednesday 5pm',
    'Book Club - Friday 6pm'
  ];
  res.json(events);
});
app.get('/contacts',(req,res)=>{
const contacts = [
    'Contact number : +91885240212',
    'Email : greenfield.community@yahoo.com'];
res.json(contacts);
});
app.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${3000}`);
})
