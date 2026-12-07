const express = require('express');
const Tickets = require('../Models/Tickets');
const AuthTokenMiddleware = require('../middleware/AuthMiddleware');
const TicketRoute = express.Router()

//Ticket Creation
TicketRoute.post('/create', AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "user") {
        return res.json({ error: "Access denied" })
    }
    try {
        const { title, description, priority } = req.body;

        if (!title || !description || !priority) {
            return res.json({ error: "All field is required" })
        }

        //ticket creating
        const ticket = await Tickets.create({
            title: title,
            description: description,
            priority: priority,
            user: req.user._id
        })

        return res.json({ success: "Ticket created successfully", ticket: ticket })

    }
    catch (e) {
        console.log("Something went wrong with ticket creation server: ", e)
        return res.status(500).json({ error: "Ticket creation server failed" })
    }
})


//Get All my Ticket
TicketRoute.get("/get", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "user") {
        return res.json({ error: "Access denied" })
    }
    try {
        const tickets = await Tickets.find({ user: req.user._id }).sort({ createdAt: -1 })
        return res.json({ tickets: tickets })
    }
    catch (e) {
        console.log("Something went wrong with Ticket fetching server: ", e)
        return res.status(500).json({ error: "Ticket Fetching server failed" })
    }
})

//get specific ticket inof
TicketRoute.get("/get/:id", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "user") {
        return res.json({ error: "Access denied" })
    }
    try {
        const id=req.params.id
        const ticket=await Tickets.findOne({_id:id, user:req.user._id})
        if(!ticket){
            return res.json({error:"Ticket not found"})
        }
        return res.json({ticket:ticket})
    }
    catch (e) {
        console.log("Something went wrong with Ticket fetching server: ", e)
        return res.status(500).json({ error: "Ticket Fetching server failed" })
    }
})

//Update Ticket
TicketRoute.put("/update/:id", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "user") {
        return res.json({ error: "Access denied" })
    }
    try {
        const id = req.params.id;
        const { title, description, priority } = req.body
        if (!title || !description || !priority) {
            return res.json({ error: "All field is required" })
        }

        const ticket = await Tickets.findOne({ _id: id, user: req.user._id })

        if (!ticket) {
            return res.json({ error: "Ticket not found" })
        }

        //update the things
        ticket.title = title,
            ticket.description = description,
            ticket.priority = priority
        await ticket.save()

        return res.json({ success: "Ticket updated successfully" })
    }
    catch (e) {
        console.log("Something went wrong with Ticket updating server: ", e)
        return res.status(500).json({ error: "Ticket updating server failed" })
    }
})

//Delete ticket
TicketRoute.delete("/delete/:id", AuthTokenMiddleware, async (req, res) => {
    if (req.role !== "user") {
        return res.json({ error: "Access denied" })
    }

    try {
        const id = req.params.id;
        const ticket = await Tickets.findOneAndDelete({ _id: id, user: req.user._id })
        if (!ticket) {
            return res.json({ error: "Ticket not found" })
        }

        return res.json({ success: "Ticket deleted successfully" })
    }
    catch (e) {
        console.log("Something went wrong with Ticket deletion server: ", e)
        return res.status(500).json({ error: "Ticket deletion server failed" })
    }
})
module.exports = TicketRoute