const mongoose=require('mongoose')
require('dotenv').config();

async function MongoDBConnect(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDB connection successful")
    }
    catch(e){
        console.log("MongoDB Connection Failed: ",e.message)
        process.exit(1)
    }
}

module.exports=MongoDBConnect