const mongoose = require ('mongoose')

const database= mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("Database Connected Successfully")
    })
    .catch((error)=>{
    console.log("Error Occurred while connecting to the DB:", error.message)    
    })


module.exports=database