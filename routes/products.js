const express = require('express');
const router = express.Router();

let products = [
    {id : "1", name : "apples", price : 30.00, inStock : true},
    {id : "2", name : "apple", price : 40.00,inStock : false}
];

router.patch('/:id/inStock',(req,res)=>{
    const product = products.find(p => p.id === req.params.id);
    const { inStock } = req.body;
    if(!products){
        return res.status(404).json('Error')
    }
    if(typeof inStock !== 'boolean'){
        return res.status(400).json({ error: "Invalid inStock value" });
    }
    product.inStock = inStock;
    res.status(200).json(product);
});

router.delete('/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: "Not found" });
  }

  products.splice(index, 1);

  res.sendStatus(204);
});
router.patch('/:id/price', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  const { price } = req.body;

  if (!product) {
    return res.status(404).json({ error: "Not found" });
  }

  if (typeof price !== 'number') {
    return res.status(400).json({ error: "Invalid price" });
  }

  product.price = price;

  res.status(200).json(product);
});

module.exports = router;