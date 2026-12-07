const express = require('express');
const Users = require('../Models/Users');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const AuthTokenMiddleware = require('../middleware/AuthMiddleware');

const AuthRouter = express.Router()

//Registeration
AuthRouter.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name.trim() || !email.trim() || !password) {
            return res.json({ error: "All field is required" })
        }

        const normalizedEmail = email.trim().toLowerCase()
        if (password.length < 6) {
            return res.json({ error: "Password must be at least 6 character" })
        }

        //check user existence
        const isUserExists = await Users.findOne({ email: normalizedEmail })

        if (isUserExists) {
            return res.json({ error: "User already exists, Please Login" })
        }

        //hash the password
        const hashedPassword = await bcrypt.hash(password, 11) //here 11 is salt for hashing uniqueness
        //store the data in database
        const user = await Users.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        })

        //create token
        const token = jwt.sign({ name: user.name, email: user.email, role: 'user' }, process.env.JWT_SECRET, { expiresIn: "1d" })

        //store token in cookie
        res.cookie("auth_token", token, {
            httpOnly: true,
            secure: process.env.ENV_NODE === "production",
            sameSite: process.env.ENV_NODE === 'production' ? 'none' : 'lax',
            path: "/",
            maxAge: 1 * 24 * 60 * 60 * 1000 //means 1day
        })

        return res.json({ success: "Registeration successful" })
    }
    catch (e) {
        console.log("Something went wrong in registration: ", e)
        res.status(500).json({ error: "Registeration server failed" })
    }
})

//Login
AuthRouter.post("/login", async (req, res) => {
    try {
        const token = req.cookies.auth_token
        if (token) {
            try {
                const decodeToken = jwt.verify(token, process.env.JWT_SECRET)
                return res.json({ error: "You're already exists", currentUser: decodeToken })
            }
            catch(e){
                res.clearCookie('auth_token')
            }
        }
        else {
            const { email, password, role } = req.body
            if (!email.trim() || !role || !password) {
                return res.json({ error: "All field is required" })
            }
            const normalizedEmail = email.trim().toLowerCase()

            let checkAccount;
            let token;

            if (role === "user") {
                checkAccount = await Users.findOne({ email: normalizedEmail })
                if (!checkAccount) {
                    return res.json({ error: "Invalid Credentials" })
                }

                const checkPassword = await bcrypt.compare(password, checkAccount.password)
                if (!checkPassword) {
                    return res.json({ error: "Invalid Credentials" })
                }

                token = jwt.sign({ name: checkAccount.name, email: checkAccount.email, role: "user" }, process.env.JWT_SECRET, { expiresIn: "1d" })
            }
            else if (role === "admin") {
                if (normalizedEmail !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
                    return res.json({ error: "Invalid Credentials" })
                }

                token = jwt.sign({ name: "Admin", email: process.env.ADMIN_EMAIL, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" })
            }

            res.cookie("auth_token", token, {
                httpOnly: true,
                secure: process.env.ENV_NODE === "production",
                sameSite: process.env.ENV_NODE === "production" ? "none" : "lax",
                path: "/",
                maxAge: 1 * 24 * 60 * 60 * 1000 //means 1d
            })

            res.json({ success: "Login successful", role: role })
        }
    }
    catch (e) {
        console.log("Something went wrong in login: ", e)
        res.status(500).json({ error: "Login server failed" })
    }

})


//LOGOUT
AuthRouter.post("/logout", async (req, res) => {
    try {
        res.clearCookie("auth_token", {
            httpOnly: true,
            sameSite: process.env.ENV_NODE === "production" ? "none" : "lax",
            secure: process.env.ENV_NODE === "production",
            path: "/",
        });

        return res.json({ success: "Logout successful" })
    }
    catch (e) {
        console.log("Something went wrong in Logout: ", e)
        res.status(500).json({ error: "Logout server failed" })
    }
})


// CurrentUser
AuthRouter.get("/me",AuthTokenMiddleware,(req,res)=>{
    return res.json({
        user:req.user,
        role:req.role
    })
})

module.exports = AuthRouter
