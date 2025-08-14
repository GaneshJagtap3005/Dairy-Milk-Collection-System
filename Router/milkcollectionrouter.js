const express = require('express')
const MilkCollection = require('../Model/milkcollectiontask')
const auth = require('../authentication/auth')

const router =new express.Router()

router.post('/add',async(req,res)=>{
    console.log("add")
})

router.post('/milkcollection/add',auth,async(req,res)=>{
    try{
        const milkcollection = new MilkCollection({
           date:new Date (req.body.date),
           deptName:req.body.deptName,
           farmerId:req.body.farmerId,
           farmerName:req.body.farmerName,
           milkType:req.body.milkType,
           liter:req.body.liter,
           fat:req.body.fat,
           degree:req.body.degree,
           water:req.body.water,
           snf:req.body.snf,
           rate:req.body.rate,
           totalRupees:req.body.totalRupees,
           pickOutRupees:req.body.pickOutRupees,
           netTotal:req.body.netTotal,
           owner: req.currentEmp._id
        }) 

        await milkcollection.save()
        res.status(201).json({
            success:true, message:"Milk Added"
        })
    }
    catch(e){
        res.status(400).json({
        success:false, message:"Milk Not Added"
        })
    }
})

module.exports = router