const mongodb = require("mongoose")

const conectDB = async () => {
    try {

        await mongodb.connect(process.env.MONGO_URL)
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}
module.exports=conectDB