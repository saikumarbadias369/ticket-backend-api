require("dotenv").config(); 
const express = require("express");
const connectDB = require("./Config/config.db")
const ticketRoutes = require("./routes/ticket.routes");
const authRouter=require("./routes/auth.routes")
const errorhandler = require("./middleware/error.middleware")


const app = express();

connectDB();
app.use(express.json());


// All ticket routes
app.use("/tickets", ticketRoutes);
app.use("/auth",authRouter  )
app.use(errorhandler)
const PORT= process.env.PORT || 5003;

app.listen(PORT, () => {
    console.log(`Server running on port${PORT}`);
});
