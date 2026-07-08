#  Booking System with Concurrency Control

This is a backend project built using Node.js and MongoDB to handle one of the most common real-world problems — **double booking**.

It includes features like time-slot booking, availability checking, and a temporary hold system (similar to what you see in IRCTC or BookMyShow).

---

## 📌 What this project does

* Prevents multiple users from booking the same slot
* Supports booking based on time slots
* Lets users check availability before booking
* Adds a temporary hold system (so a slot is reserved for a short time)
* Automatically releases holds if not confirmed

---

##  Why I built this

In real systems, users can hit the “book” button at the same time.
Without proper handling, this leads to **race conditions** and duplicate bookings.

I wanted to build something that handles this properly using database-level solutions instead of just frontend checks.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## 📂 API Endpoints

### 🔹 Hold a slot

```
POST /api/bookings/hold
```

**Body:**

```json
{
  "roomId": "ROOM_ID",
  "userEmail": "test@gmail.com",
  "date": "2026-07-10",
  "timeSlot": "09:00-11:00"
}
```

---

### 🔹 Confirm booking

```
POST /api/bookings/confirm
```

---

### 🔹 Check availability

```
GET /api/bookings/availability?roomId=ROOM_ID&date=2026-07-10
```

---

## ⚙️ How it works (simple flow)

1. User selects a slot → a **temporary hold** is created
2. The hold lasts for ~5 minutes
3. If the user confirms → booking is finalized
4. If not → the slot is automatically freed

---

## 🔐 How double booking is prevented

A **unique compound index** is used at the database level:

```
(roomId, date, timeSlot)
```

This ensures that even if multiple requests come at the same time, only one booking can succeed.

---

##  How to test it

You can use Postman or Thunder Client:

* Try sending multiple booking requests for the same slot
* You’ll see that only one goes through

---

##  Setup

```bash
git clone https://github.com/your-username/booking-system-with-concurrency-control.git
cd booking-system-with-concurrency-control
npm install
npm run dev
```

---

##  What makes this project strong

* Solves a real-world backend problem
* Uses database-level constraints (not just logic checks)
* Implements a temporary reservation system
* Shows understanding of concurrency handling

---


## Author

Tanisha Negi
