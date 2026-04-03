const express = require('express');
const router = express.Router();

router.get('/',(req,res)=>{
    res.json([
        
        "Contact number : +91 956693473",
        "Email : greenfieldcenter@gmail.com"
    ]);
});

module.exports = router