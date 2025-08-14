const express = require ('express')
const router = express.Router();
const auth = require('../authentication/auth')
const Task = require('../Model/task')

router.get('/login/producerreport',auth, async(req,res)=>{
    try{
        const tasks = await Task.find({ owner:req.currentEmp._id })
        res.status(200).json({success:true, data:tasks })
    }
    catch(e){
        res.status(500).json({ success: false, message:e.message })
    }
})

router.delete('/farmerreport/delete/:id', async(req,res)=>{
    try{
        const deleteFarmer = await Task.findByIdAndDelete(req.params.id)
        // res.status(200).json({message:"ok"})
        if(!deleteFarmer){
            res.status(400).json({success:false,message:"Failed To Delete"})
        }
        else{
            res.status(200).json({success:true,message:"Farmer Report Delete Successfully...."})
        }
        
    }
    catch(e){
        res.status(500).json({success:false,message:"Server error!!!"})
    }
})

router.put('/farmerreport/update/:id', async (req, res) => {
  try {
    const updateFarmer = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true, 
    });

    if (!updateFarmer) {
      return res.status(404).json({ success: false, message: 'Farmer Report not found!' });
    }

    res.status(200).json({ success: true, message: 'Farmer Report updated successfully', data: updateFarmer });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Server Error!' });
  }
});

router.get('/farmerreport/:id', async (req,res)=>{
  try{
    const farmer = await Task.findById(req.params.id)
    if(!farmer){
      return res.status(404).json({success:false, message: 'Farmer not found'})
    }
    res.status(200).json({success:true, data: farmer})
  }
  catch(e){
    res.status(500).json({success:false, message:'Server error'})
  }
})

module.exports = router;