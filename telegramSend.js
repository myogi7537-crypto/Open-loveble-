import 'dotenv/config';
import fetch from "node-fetch"; // stable fetch for Termux
import { encrypt } from "./lib/encryption.js";

// Your data
const data = { user: "Yogi", message: "Hello AI" };

// Encrypt
const encryptedMessage = encrypt(JSON.stringify(data));
console.log("Encrypted data:", encryptedMessage);

// Telegram send function with retry
async function sendToTelegram(message) {
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  const payload = {
    chat_id: process.env.TELEGRAM_CHAT_ID,
    text: message
  };

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      console.log("Telegram response:", data);
      break; // success, exit loop
    } catch (err) {
      console.log(`Attempt ${attempt} failed:`, err.message);
      if (attempt === 3) {
        console.log("All retries failed. Check your network or VPN.");
      }
    }
  }
}

// Call the function
sendToTelegram(encryptedMessage);
