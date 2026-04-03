const express = require('express');
const router = express.Router();
router.get('/',(req,res)=>{
    res.json([
        "Art Class : Tuesday 4pm",
        "Music class : Monday 9pm"
    ])
});
module.exports = router;