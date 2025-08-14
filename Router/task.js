const express = require('express');
const Task = require('../Model/task');
const auth = require('../authentication/auth');

const router = new express.Router();

// Add new task

router.post('/task/add', auth, async (req, res) => {
  try {
    const task = new Task({
      deptName: req.body.deptName,
      farmerId: req.body.farmerId,
      farmerName: req.body.farmerName,
      milkType: req.body.milkType,
      dist: req.body.dist,
      taluka: req.body.taluka,
      villege: req.body.villege,
      mobileNo: req.body.mobileNo,
      bankName: req.body.bankName,
      accountHolderName: req.body.accountHolderName,
      accountNo: req.body.accountNo,
      ifscCode: req.body.ifscCode,
      branchName: req.body.branchName,
      pickUp: req.body.pickUp,
      owner: req.currentEmp._id, 
    });

    await task.save();
    res.status(201).send({ success: true, message: 'Task added successfully', task });
  } catch (e) {
    res.status(400).send({ success: false, error: e.message });
  }
});

module.exports = router;

// router.get('/task/list', auth, async (req, res) => {
//   try {
//     const tasks = await Task.find({ owner: req.currentEmp._id });
//     res.send(tasks);
//   } catch (e) {
//     res.status(500).send({ error: e.message });
//   }
// });
