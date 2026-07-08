import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
roomId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Room",
required: true
},
userEmail: String,
date: {
type: String,
required: true
},
timeSlot: {
type: String,
required: true
},
status: {
type: String,
enum: ["held", "confirmed"],
default: "held"
},
expiresAt: {
type: Date
}
});

//  THIS PREVENTS DOUBLE BOOKING
bookingSchema.index({ roomId: 1, date: 1 ,timeSlot:1}, { unique: true });

//  TTL index → auto delete expired holds
bookingSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Booking", bookingSchema);
