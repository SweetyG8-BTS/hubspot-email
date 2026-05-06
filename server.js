const express = require("express");
const app = express();

// Function to generate ICS
function generateICS() {
  const start = "20260508T090000Z";
  const end = "20260508T100000Z";
  const now = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//YourApp//Meeting//EN
METHOD:REQUEST
BEGIN:VEVENT
UID:${Date.now()}@yourapp.com
DTSTAMP:${now}
DTSTART:${start}
DTEND:${end}
SUMMARY:Discovery Call
DESCRIPTION:Meeting with our team
LOCATION:Google Meet
STATUS:CONFIRMED
SEQUENCE:0
END:VEVENT
END:VCALENDAR`;
}

// Route to download ICS
app.get("/invite.ics", (req, res) => {
  const ics = generateICS();

  res.setHeader("Content-Type", "text/calendar");
  res.setHeader("Content-Disposition", "attachment; filename=invite.ics");

  res.send(ics);
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});