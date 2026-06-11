const { Bot, webhookCallback } = require("grammy");

// Create your bot using your token
const bot = new Bot("8862356422:AAH9NLQStE66JZBXrFJgbX560evjcfJcTuU");

// Tell the bot what to say when you type /start
bot.command("start", (ctx) => {
  return ctx.reply("🚀 Welcome to Empirical! The server is now awake and responding perfectly!");
});

// Catch any other messages
bot.on("message", (ctx) => {
  return ctx.reply("I received your message! Custom functions coming soon.");
});

// Export the webhook handler for Vercel
module.exports = webhookCallback(bot, "https");
