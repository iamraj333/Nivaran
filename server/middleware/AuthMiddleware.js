const Users = require("../Models/Users");
const jwt=require('jsonwebtoken')

const AuthTokenMiddleware = async (req, res, next) => {
    const token = req.cookies.auth_token;
    if (!token) {
        return res.json({ error: "Token not found" })
    }
    else {
        try {
            const decodeToken = jwt.verify(token, process.env.JWT_SECRET)
            req.user = decodeToken

            if (decodeToken.role === "user") {
                const currentUser = await Users.findOne({ email: decodeToken.email }).select("-password")
                if (!currentUser) {
                    return res.json({ error: "User not found" })
                }
                req.user = currentUser
                req.role = "user"
                return next()
            }
            if (decodeToken.role === "admin") {
                req.user = { name: "Admin", email: process.env.ADMIN_EMAIL }
                req.role = "admin"
                return next()
            }

            return res.status(403).json({
                error: "Invalid user role"
            })
        }
        catch (e) {
            console.log("Token Error: ", e.message)
            res.status(401).json({ error: "Token is invalid or expired" })
        }
    }
}

module.exports=AuthTokenMiddleware