// const fs = require("fs");
const Ticket = require("../models/ticket.model");
const axios = require("axios");

// let Tickets = JSON.parse(fs.readFileSync("tickets.json"));

// function saveTickets() {
//     fs.writeFileSync("tickets.json", JSON.stringify(Tickets, null, 2));
// }


// exports.getAllTickets = async (req, res, next) => {
//     try {
//         const tickets = await Ticket.find()
//         res.json(tickets);
//     } catch (error) {
//         next(error)
//     }
// }


exports.getAllTickets = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const order = req.query.order == "asc" ? 1 : -1;
        const sortField = req.query.sort || "createdAt";

        const skip = (page - 1) * limit;
        console.log("skip>> " + skip)
        const tikcets = await Ticket.find({ user: req.user.id })
            .sort({ [sortField]: order })
            .skip(skip)
            .limit(limit)

        const total = await Ticket.countDocuments()
        if (!tikcets.length) {
            return res.json({ message: "Currenlty you don't have tickets to work" })
        }

        res.json({
            total,
            page,
            totalPage: Math.ceil(total / limit),
            data: tikcets


        })


    } catch (error) {
        next(error)
    }

}


exports.createTicket = async (req, res) => {
    const { ticketId, issue, AccountName } = req.body;

    if (!ticketId || !AccountName || !issue) {
        return res.status(400).json({ message: "Data Required" });
    }

    const newticket = await Ticket.create({
        // id: Tickets.length ? Tickets[Tickets.length - 1].id + 1 : 1,
        ticketId,
        AccountName,
        // comments: [],
        issue,
        user: req.user.id
        // status: "open"
    })



    res.json({
        message: "Ticket Added Successfully",
        ticket: newticket
    });
};

exports.updateComment = async (req, res) => {

    const { comments } = req.body;

    const ticket = await Ticket.findByIdAndUpdate(req.params.id, { $push: { comments: comments } }, { new: true })

    if (!ticket) return res.status(404).json({ message: "Not Found" });

    res.json(ticket);
};

exports.deleteTicket = async (req, res) => {


    const ticket = await Ticket.findByIdAndDelete(req.params.id)

    if (!ticket) return res.status(404).json({ message: "Not Found" });

    res.json({ message: "Deleted Successfully" });
};

exports.updateStatus = async (req, res) => {

    const { status } = req.body;

    const ticket = await Ticket.findByIdAndUpdate(req.params.id, { status }, { new: true })

    if (!ticket) res.status(400).json({ message: "Not Found" })
    res.json(ticket);
};

exports.filterByStatus = (req, res) => {
    const status = req.params.status;
    const filtered = Tickets.filter(t => t.status === status);
    res.json(filtered);
};

exports.searchByAccount = (req, res) => {
    const name = req.params.name.toLowerCase();
    const result = Tickets.filter(t =>
        t.AccountName.toLowerCase().includes(name)
    );
    res.json(result);
};

exports.fetchUserTicket = async (req, res) => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");

        const user = response.data;

        const newticket = {
            id: Tickets.length ? Tickets[Tickets.length - 1].id + 1 : 1,
            ticketId: 100 + Tickets.length + 1,
            AccountName: user.company.name,
            comments: [],
            issue: "Auto-created from API",
            status: "open"
        };

        Tickets.push(newticket);
        saveTickets();

        res.json(newticket);

    } catch (error) {
        res.status(500).json({ message: "External API Error" });
    }
};
