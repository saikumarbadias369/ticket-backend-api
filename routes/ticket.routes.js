const express = require("express");
const router = express.Router();
const controller = require("../controllers/ticket.controller");
const protect = require("../middleware/auth.middleware");
const isAdmin = require("../middleware/role.middleware");

router.get("/",protect, controller.getAllTickets);
router.post("/",protect, controller.createTicket);
router.put("/:id", protect,controller.updateComment);
router.delete("/:id",protect,isAdmin, controller.deleteTicket);
router.put("/:id/status",protect, controller.updateStatus);
router.get("/status/:status",protect, controller.filterByStatus);
router.get("/account/:name",protect, controller.searchByAccount);
router.get("/fetch-user-ticket",protect, controller.fetchUserTicket);

module.exports = router;
