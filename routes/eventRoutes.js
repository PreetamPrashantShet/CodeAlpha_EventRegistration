const express = require("express");
const router = express.Router();
const db = require("../database");

// =========================
// Add Event
// =========================
router.post("/events", (req, res) => {

    const { name, date, location } = req.body;

    db.run(
        "INSERT INTO events(name, date, location) VALUES(?,?,?)",
        [name, date, location],
        function(err){

            if(err){
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Event Added Successfully"
            });

        }
    );

});

// =========================
// View All Events
// =========================
router.get("/events", (req,res)=>{

    db.all("SELECT * FROM events", [], (err,rows)=>{

        if(err){
            return res.status(500).json(err.message);
        }

        res.json(rows);

    });

});

// =========================
// Register for Event
// =========================
router.post("/register",(req,res)=>{

    const {studentName,email,eventId}=req.body;

    db.run(
        "INSERT INTO registrations(studentName,email,eventId) VALUES(?,?,?)",
        [studentName,email,eventId],
        function(err){

            if(err){
                return res.status(500).json(err.message);
            }

            res.json({
                message:"Registration Successful"
            });

        }
    );

});

// =========================
// View Registrations
// =========================
router.get("/registrations",(req,res)=>{

    db.all(
        `SELECT registrations.id,
                studentName,
                email,
                events.name AS event
         FROM registrations
         JOIN events
         ON registrations.eventId=events.id`,
        [],
        (err,rows)=>{

            if(err){
                return res.status(500).json(err.message);
            }

            res.json(rows);

        });

});

// =========================
// Cancel Registration
// =========================
router.delete("/registrations/:id",(req,res)=>{

    db.run(
        "DELETE FROM registrations WHERE id=?",
        [req.params.id],
        function(err){

            if(err){
                return res.status(500).json(err.message);
            }

            res.json({
                message:"Registration Cancelled"
            });

        });

});

module.exports = router;