require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const PREFIX = "!";

client.once('ready', () => {
  console.log(`✅ Bot online sebagai ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === "pastebin") {
    const text = args.join(" ");

    if (!text) {
      return message.reply("❌ Contoh: `!pastebin teks yang mau diupload`");
    }

    try {
      const response = await axios.post(
        "https://pastebin.com/api/api_post.php",
        new URLSearchParams({
          api_dev_key: process.env.PASTEBIN_API_KEY,
          api_option: "paste",
          api_paste_code: text,
          api_paste_private: "1",
          api_paste_expire_date: "1D"
        })
      );

      message.reply(`✅ **Berhasil diupload ke Pastebin:**\n🔗 ${response.data}`);
    } catch (err) {
      console.error(err);
      message.reply("❌ Gagal upload ke Pastebin.");
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
