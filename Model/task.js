const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  deptName: {
    type: String,
    required: true,
  },
  farmerId:{
    type: String,
    required: true,
  },
  farmerName:{
    type: String,
    required: true,
  },
  milkType: {
    type: String,
    required: true,
  },
  dist:{
    type: String,
    required: true,
  },
  taluka:{
    type: String,
    required: true,
  },
  villege: {
    type: String,
    required: true,
  },
  mobileNo:{
    type: String,
    required: true,
  },
  bankName:{
    type: String,
    required: true,
  },
  accountHolderName: {
    type: String,
    required: true,
  },
  accountNo:{
    type: String,
    required: true,
  },
  ifscCode:{
    type: String,
    required: true,
  },
  branchName:{
    type: String,
    required: true,
  },
  pickUp:{
    type: String,
    required: true,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Login' // reference to the Login user model
  }
});

const Task = mongoose.model('Task', taskSchema);
module.exports = Task;
