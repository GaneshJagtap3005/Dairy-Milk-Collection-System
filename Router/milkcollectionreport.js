const express = require ('express')
const router = express.Router();
const auth = require('../authentication/auth')
const MilkCollectionTask = require('../Model/milkcollectiontask')

router.get('/milkreport',auth, async(req,res)=>{
    try{
        const milkReportTasks = await MilkCollectionTask.find({ owner:req.currentEmp._id })
        res.status(200).json({success:true, data:milkReportTasks })
    }
    catch(e){
        res.status(500).json({ success: false, message:e.message })
    }
})

// router.get('/milkreport/:farmerId', async(req,res)=>{
//     const {farmerId} = req.params

//     if(!farmerId || farmerId.trim() === ''){
//         return res.status(400).json({success:false,message:e.message})
//     }
//     try{
//         const entries = await MilkCollectionTask.find({
//             farmerId: farmerId.trim()
//         })
//         res.json(entries)
//     }
//     catch(e){
//         res.status(500).json({message:false, error:"server error"})
//     }
// })


router.get('/milkreport/:farmerId',auth, async (req, res) => {
  const { farmerId } = req.params;
  const { fromDate, toDate } = req.query;

  if (!farmerId || farmerId.trim() === '') {
    return res.status(400).json({ success: false, message: "Invalid Farmer ID" });
  }

  let filter = { farmerId: farmerId.trim(), owner:req.currentEmp._id };

  if (fromDate && toDate) {
    filter.date = {
      $gte: new Date(fromDate + 'T00:00:00.000Z'),
      $lte: new Date(toDate + 'T23:59:59.999Z')
    };
  }

  try {
    const entries = await MilkCollectionTask.find(filter);
    res.status(200).json({success:true,message:entries});
    // console.log(entries)
  } catch (e) {
    res.status(500).json({ success: false, error: "Server error" });
  }
});

router.delete('/milkcollectionreport/delete/:id', async(req,res)=>{
  try{
    const deleteMilkCollection = await MilkCollectionTask.findByIdAndDelete(req.params.id)
    if(!deleteMilkCollection){
      res.status(400).json({success:false, message:"Failed to delete.."})
    }
    else{
      res.status(400).json({success:true, message:"Delete successfully..."})
    }
  }
  catch(e){
    res.status(500).json({success:false, error:"Server Error..."})
  }
})

router.put('/milkcollectionreport/update/:id', async(req,res)=>{
  try{
    const editMilkCollection = await MilkCollectionTask.findByIdAndUpdate(req.params.id, req.body,{
      new:true,
      runValidators:true
    })
    if(!editMilkCollection){
      req.status(400).json({success:false, message:"Milk Collection not Update..."})
    }
    res.status(200).json({success:true, message:"Milk Update Successfully..."})
  }
  catch(e){
    res.status(500).json({success:false, message:"Server error!!!"})
  }
})

router.get('/milkcollectionreport/:id', async (req,res)=>{
  try{
    const farmer = await MilkCollectionTask.findById(req.params.id)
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