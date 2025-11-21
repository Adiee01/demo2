const mongoose = require('mongoose');

module.exports = {
  async connect(){
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/freshbite';
    try{
      await mongoose.connect(uri, { useNewUrlParser:true, useUnifiedTopology:true });
      console.log('MongoDB connected');
    }catch(err){
      console.error('MongoDB connection error', err.message);
    }
  }
};
