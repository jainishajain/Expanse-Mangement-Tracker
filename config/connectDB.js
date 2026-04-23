const mongoose = require('mongoose');
const colors = require('colors');
const connectDb = async () => {
  try{
     await mongoose.connect('mongodb+srv://jainisha0307:Mangodb@123@cluster0.kxbqn.mongodb.net/Expensenew');
     console.log(`server Running On ${mongoose.connection.host}`.bgCyan.white);
  }catch(error){
  console.log(`${error}`.bgBlue);
  }
  
};

module.exports = connectDb;