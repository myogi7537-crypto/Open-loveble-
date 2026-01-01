import express from "express";
import { encrypt } from "./lib/encryption.js";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/send", async (req, res) => {
  const encrypted = encrypt(JSON.stringify(req.body));

  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: encrypted
    })
  });

  res.json({ status: "sent", encrypted });
});

app.get("/", (req, res) => {
  res.send("Backend alive");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running...");
});
