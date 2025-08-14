const express = require('express')
const RateChartModel = require('../Model/rateChart')
const auth = require('../authentication/auth')

const router = new express.Router()

router.post('/ratechart/add', auth, async(req,res)=>{
    console.log("Router")
    try{
        const rateChart = new RateChartModel({
            
            fixFat : req.body.fixFat,
            fixSnf : req.body.fixSnf,
            fixRate : req.body.fixRate,
            fatPerPoint : req.body.fatPerPoint,
            snfPerPoint : req.body.snfPerPoint,
            owner: req.currentEmp._id,

        })
        await rateChart.save()
        res.status(200).json({success:true, message:rateChart})
    }
    catch(e){
        res.status(400).json({success:false, message:"Failed to add", error:e.message})
    }
})

router.get('/ratechart/latest', auth, async (req,res)=>{
    try{
        const latestRateChart = await RateChartModel.findOne({owner:req.currentEmp._id})
        .sort({ _id: -1})
        .limit(1)

        if(!latestRateChart){
            return res.status(400).json({success:false, message:"No rate chart Found..."})
        }
        else{
            res.status(200).json({success:true, data: latestRateChart})
        }
    }
    catch(e){
        res.status(500).json({success:false, message:"Server Error..."})
        
    }
})

module.exports = router;