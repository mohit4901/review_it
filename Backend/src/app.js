const express = require('express');
const aiRoutes = require("./routes/ai.routes")
const cors = require('cors')   // yaha se require kra and niche app.use(cors) se usko use kr liya 

const app= express()

app.use(cors())

app.use(express.json())

app.get('/', (req,res)=>{
    res.send('hello world')
})

app.use('/ai', aiRoutes)  // iise hamare server pe koi bhi ai se shuru hoti req aayegi to vo ai routes pe jayegi 

module.exports = app;
