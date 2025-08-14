const mongoose = require('mongoose')

const rateChartSchema = new mongoose.Schema({
    fixFat:{
        type:String,
        required:true
    },
    fixSnf:{
        type:String,
        required:true
    },
    fixRate:{
        type:String,
        required:true
    },
    fatPerPoint:{
        type:String,
        required:true
    },
    snfPerPoint:{
        type:String,
        required:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Login'
    }
})

const RateChart = mongoose.model('RateChart', rateChartSchema)
module.exports = RateChart;