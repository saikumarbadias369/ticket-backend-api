const User = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


exports.register = async (req, res, next) => {


    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fileds are required" })
        }

        const user = await User.findOne({ email })

        if (user) {
            return res.status(400).json({ message: "User already present" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newuser = await User.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newuser._id,
                name: newuser.username,
                email: newuser.email
            }
        });
    } catch (error) {
        next(error)
    }

}



exports.login = async (req, res, next) => {


    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fileds are required" })
        }

        const user = await User.findOne({ email })
console.log("User role during login:", user);
        // console.log(user)

        if (!user) {
            return res.status(400).json({ message: "Invalid Credintials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        console.log("process.env.JWT_SECRET> "+process.env.JWT_SECRET,process.env.JWT_EXPIRES )
        const token = jwt.sign(
            { id: user._id,role: user.role  },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        )
        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
        next(error)
    }

}