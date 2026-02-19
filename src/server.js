const express = require('express');

const path = require('path');

const crypto = require('crypto');

const sqlite3 = require('sqlite3').verbose();

const QRCode = require('qrcode');
const { start } = require('repl');

const app = express();

app.use(express.json()); 
app.use(express.static('public')); 

const dbPath = path.join(__dirname, "..", "db", "attendance.db");

const db = new sqlite3.Database(dbPath); 

app.get("/health", (req, res) => {
  res.status(200).json({ok: true, service: "qr-code-generator"});}); 


app.post("/sessions/start", async (req, res) => {
  try{
    const className = (req.body.className || "").trim();
    const durationMinutes = Number(req.body.durantionMinutes || 3);
    if (!className) {
      return res.status(400).json({error: "className is required"});
    }
    const now = new Date();
    const endsAt = new Date(now.getTime() + durationMinutes *60000);

    const sessionID = crypto.randomUUID(); 
    const token = crypto.randomBytes(16).toString("hex");

    const payload = {
      sessionID,
      token,
      expiresAt: endsAt.toISOString(),
    }; 

    const qrDataUrl = await QRCode.toDataURL(JSON.stringify(payload));

    const sql = 'INSERT INTO sessions (id, class_name, token, starts_at, ends_at, is_open) VALUES (?, ?, ?, ?, ?, 1)'; 

    db.run(
      sql,
    [sessionID, className, token, now.toISOString(), endsAt.toISOString()],
    function(err) {
      if (err) {
        return res.status(500).json({error: "Failed to create session", details: err.message});
      }

      return res.status(201).json({
        sessionID,
        className,
        startsAt: now.toISOString(),
        endsAt: endsAt.toISOString(),
        qrCode: qrDataUrl,
      });
    }
    );
  } catch (error) {
    return res.status(500).json({error: "Internal server error", details: error.message});
  }
});

const PORT = process.env.PORT || 3000; 

app.listen(PORT, ()=>{
  console.log(`Server is running on port ${PORT}`);
})





