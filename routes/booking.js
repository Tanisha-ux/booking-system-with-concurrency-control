import express from "express";
import { 
    bookRoom,
    getAvailability, 
    holdSlot,
    confirmBooking } from "../controllers/bookingController.js";


const router = express.Router();


router.post("/book", bookRoom);

router.get("/availability", getAvailability);

router.post("/hold", holdSlot);
router.post("/confirm", confirmBooking);

export default router;
