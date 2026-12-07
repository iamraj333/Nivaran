const express = require('express')
const Tickets = require('../Models/Tickets')
const AuthTokenMiddleware = require('../middleware/AuthMiddleware')
const AdminRoute = express.Router()


//Fetch all Ticket
AdminRoute.get("/ticket/all", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "admin") {
        return res.json({ error: "Access denied" })
    }
    try {
        const { search, priority, status } = req.query
        const filter = {} //store all filter

        //status
        if (status) {
            if (!["Open", 'In Progress', "Resolved"].includes(status)) {
                return res.json({ error: "Invalid status" })
            }
            filter.status = status
        }

        //priority
        if (priority) {
            if (!["Low", "Medium", "High"].includes(priority)) {
                return res.json({ error: "Invalid status" })
            }
            filter.priority = priority
        }

        //Search with title text
        if (search && search.trim()) {
            filter.title = { $regex: search, $options: 'i' } //regex check the text present insdie title or not, and i defines uppercase and lowercase doesn't matter
        }

        const tickets = await Tickets.find(filter).populate("user", "name email").sort({ createdAt: -1 })
        return res.json({ tickets: tickets })

    }
    catch (e) {
        console.log("Something went wrong with ticket fetching server: ", e)
        return res.status(500).json({ error: "Ticket fetching server failed" })
    }
})

//Get specific ticket
AdminRoute.get("/ticket/:id", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "admin") {
        return res.json({ error: "Access denied" })
    }
    try {
        const id = req.params.id
        const ticket = await Tickets.findOne({ _id: id }).populate("user", "name email")
        if (!ticket) {
            return res.json({ error: "Ticket not found" })
        }

        return res.json({ ticket: ticket })
    }
    catch (e) {
        console.log("Something went wrong with ticket fetching server: ", e)
        return res.status(500).json({ error: "Ticket fetching server failed" })
    }
})

//Upate the status of ticket
AdminRoute.patch("/ticket/update/:id", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "admin") {
        return res.json({ error: "Access denied" })
    }
    try {
        const id=req.params.id
        const {status}=req.body

        if(!["Open","In Progress", "Resolved"].includes(status)){
            return res.json({error:"Invalid status"})
        }

        const ticket=await Tickets.findByIdAndUpdate(id,{status:status},{new:true,runValidators:true}).populate("user",'name email')
        if(!ticket){
            return res.json({error:"Ticket not found"})
        }

        return res.json({success:"Ticket status updated successfully",ticket:ticket})
    }
    catch (e) {
        console.log("Something went wrong with ticket update server: ", e)
        return res.status(500).json({ error: "Ticket update server failed" })
    }
})

module.exports = AdminRoute