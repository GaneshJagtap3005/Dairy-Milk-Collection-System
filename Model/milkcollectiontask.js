const mongoose = require('mongoose')

const milkcollectionSchema = new mongoose.Schema({
    date:{
        type:Date,
        required:true
    },
    deptName:{
        type:String,
        required:true
    },
    farmerId:{
        type:String,
        required:true
    },
    farmerName:{
        type:String,
        required:true
    },
    milkType:{
        type:String,
        required:true
    },
    liter:{
        type:String,
        required:true
    },
    fat:{
        type:String,
        required:true
    },
    degree:{
        type:String,
        required:true
    },
    water:{
        type:String,
        required:true
    },
    snf:{
        type:String,
        required:true
    },
    rate:{
        type:String,
        required:true
    },
    totalRupees:{
        type:String,
        required:true
    },
    pickOutRupees:{
        type:String,
        required:true
    },
    netTotal:{
        type:String,
        required:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Login'
    }
})

const MilkCollection = mongoose.model('Milkcollection', milkcollectionSchema)
module.exports = MilkCollection