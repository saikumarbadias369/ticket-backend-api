const mongodb = require("mongoose")

const conectDB = async () => {
    try {

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully to:", mongoose.connection.host);
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}
module.exports = conectDB