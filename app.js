require('dotenv').config();

const TelegramBot = require('node-telegram-bot-api');

// GET TOKEN
const token = process.env.BOT_TOKEN;

// SAFETY CHECK
if (!token) {
  console.log("BOT TOKEN NOT FOUND");
  process.exit(1);
}

// CREATE BOT
const bot = new TelegramBot(token, { polling: true });

// START COMMAND
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "TalentHub is a Web3 hiring platform. Use /app to open.");
});

// APP BUTTON
bot.onText(/\/app/, (msg) => {
  bot.sendMessage(msg.chat.id, "Open TalentHub", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "Open App", web_app: { url: "https://vermillion-ganache-e8cfa9.netlify.app/" } }]
      ]
    }
  });
});

console.log("✅ Bot running...");