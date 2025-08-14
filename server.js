const express  = require('express')
const port = 4005 
const server = express()
const cors = require('cors')

const taskRouter = require('./Router/task')
const loginRouter = require('./Router/login')
const milkrouter = require('./Router/milkcollectionrouter')
const producerReportRouter = require('./Router/producer')
const milkReportRouter = require('./Router/milkcollectionreport')
const rateChartRouter = require('./Router/rateChart')

server.use(cors())
server.use(express.json())
server.use(loginRouter)
server.use(taskRouter)
server.use(producerReportRouter)
server.use(milkrouter)
server.use(milkReportRouter)
server.use(rateChartRouter)

require('./Database/db')

server.listen(port,(error)=>{
    if(error){
        console.log(error)
    }
    console.log(`server is running on ${port}`)
})