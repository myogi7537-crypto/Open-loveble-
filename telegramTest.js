import 'dotenv/config';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

if (!BOT_TOKEN || !CHAT_ID) {
  console.log("❌ BOT_TOKEN or CHAT_ID missing");
  process.exit(1);
}

const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

const payload = {
  chat_id: CHAT_ID,
  text: "✅ TEST MESSAGE: Telegram bot is working"
};

const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
});

const data = await res.json();
console.log("Telegram response:", data);
