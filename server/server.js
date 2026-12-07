const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const MongoDBConnect = require('./config/MongoDBConnection')
const AuthRouter = require('./Router&Controller/Authentication')
const TicketRoute = require('./Router&Controller/TicketRouteController')
const AdminRoute = require('./Router&Controller/AdminRouteController')
require('dotenv').config()

const myapp = express()

/*=================== Middlewares ================================*/
myapp.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}))
myapp.use(cookieParser()) //read cookie from request
myapp.use(express.json()) //read json

/*========= Home Route============================  */
myapp.get("/",(req, res) => {
    res.json({ message: "Nivaran Server is running" })
})

myapp.use("/",AuthRouter)
myapp.use("/ticket",TicketRoute)
myapp.use("/admin",AdminRoute)

// Error Handling route
myapp.use((err, req, res, next) => {
    res.status(500).json({ error: "Server is not responding..." })
})

const PORT = process.env.PORT || 5000
MongoDBConnect().then(() => {
    myapp.listen(PORT, () => {
        console.log(`Nivaran server is running on port ${PORT}`)
    })
})
