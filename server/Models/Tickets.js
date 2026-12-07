const mongoose=require('mongoose')

const ticketSchema=new mongoose.Schema({
    title:{type:String,required:true,trim:true},
    description:{type:String,required:true,trim:true},
    priority:{type:String,enum:['Low','Medium','High'],default:'Medium'},
    status:{type:String,enum:['Open','In Progress','Resolved'],default:'Open'},
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
},{timestamps:true})

const Tickets=mongoose.model("Ticket",ticketSchema)
module.exports=Tickets