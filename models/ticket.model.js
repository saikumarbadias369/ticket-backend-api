const mongoose = require("mongoose");
const ticketSchema = new mongoose.Schema({
    ticketId: { type: Number, required: true,unique:true },
    AccountName: { type: String, required: true },
    issue: { type: String, required: true },
    comments: { type: [String], default: [] },
    status: {
        type: String,
        enum: ["open", "in-progress", "closed"],
        default: "open"
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema)