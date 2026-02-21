const jwt = require("jsonwebtoken")

const protect = (req, res, next) => {
    try {
        const authHeadder = req.headers.authorization
        console.log(authHeadder)
        if (!authHeadder || !authHeadder.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Not Authorized" })
        }
        const token = authHeadder.split(" ")[1]
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode

        console.log(decode)
        next()
    } catch (error) {
        res.status(401).json({ message: "Token invalid or expired" });
    }


}

module.exports = protect;