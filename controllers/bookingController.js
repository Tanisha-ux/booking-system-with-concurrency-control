import Booking from "../models/Booking.js";

export const bookRoom = async (req, res) => {
try {
const { roomId, userEmail, date ,timeSlot} = req.body;

    const booking = new Booking({
        roomId,
        userEmail,
        date,
        timeSlot
    });

    await booking.save();

    return res.json({ msg: "Booking successful" });

} catch (err) {
    
    if (err.code === 11000) {
        return res.status(400).json({
            msg: "This time slot is already booked"
        });
    }

    return res.status(500).json({
        error: err.message
    });
}


};



export const getAvailability = async (req, res) => {
try {
const { roomId, date } = req.query;

    
    const allSlots = [
        "09:00-11:00",
        "11:00-13:00",
        "13:00-15:00",
        "15:00-17:00",
        "17:00-19:00"
    ];

    
    const bookings = await Booking.find({ roomId, date });

    const bookedSlots = bookings.map(b => b.timeSlot);

    
    const availableSlots = allSlots.filter(
        slot => !bookedSlots.includes(slot)
    );

    res.json({
        roomId,
        date,
        availableSlots
    });

} catch (err) {
    res.status(500).json({ error: err.message });
}


};



export const holdSlot = async (req, res) => {
try {
const { roomId, userEmail, date, timeSlot } = req.body;

    const holdTime = 5 * 60 * 1000; // 5 minutes

    const booking = new Booking({
        roomId,
        userEmail,
        date,
        timeSlot,
        status: "held",
        expiresAt: new Date(Date.now() + holdTime)
    });

    await booking.save();

    res.json({
        msg: "Slot held for 5 minutes",
        expiresAt: booking.expiresAt
    });

} catch (err) {
    if (err.code === 11000) {
        return res.status(400).json({
            msg: "Slot already booked or held"
        });
    }

    res.status(500).json({ error: err.message });
}

};


export const confirmBooking = async (req, res) => {
try {
const { roomId, date, timeSlot } = req.body;

    const booking = await Booking.findOneAndUpdate(
        {
            roomId,
            date,
            timeSlot,
            status: "held"
        },
        { status: "confirmed", expiresAt: null },
        { new: true }
    );

    if (!booking) {
        return res.status(400).json({
            msg: "Hold expired or not found"
        });
    }

    res.json({ msg: "Booking confirmed" });

} catch (err) {
    res.status(500).json({ error: err.message });
}


};
