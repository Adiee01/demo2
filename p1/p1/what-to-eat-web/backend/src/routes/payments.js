const express = require('express');
const router = express.Router();
// Placeholder payment endpoints
router.post('/create', (req,res)=>{
  res.json({ok:true, clientSecret: 'demo-secret'});
});
module.exports = router;
