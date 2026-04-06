const express = require('express');
const app = express();
const loyaltyRouter = require('./routes/loyalty');
app.use('/loyalty', loyaltyRouter);
const productsRouter = require('./routes/products');
app.use('/products', productsRouter);
app.use(express.static('public'))
const contactRouter = require('./routes/contact');
app.use('/contact',contactRouter);
const eventsRouter = require('./routes/events');
const classesRouter = require('./routes/classes')
app.use(express.json());
app.use('/classes',classesRouter)
app.use('/events', eventsRouter);

app.get('/', (req, res) => {
  res.send('Welcome to Greenfield Community Center!');
});

const port = 3000;
app.listen(port, () => {
  console.log(`Community Center server running at http://localhost:${port}`);
});
