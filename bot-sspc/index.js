require("dotenv").config();
require('./deploy-commands');
const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages, // 🔥 CLAVE
    GatewayIntentBits.MessageContent,  // 🔥 CLAVE
    GatewayIntentBits.GuildVoiceStates
  ],
  partials: [
    Partials.Channel // 🔥 NECESARIO PARA DMs
  ]
});
client.commands = new Collection();

// 📂 CARGAR COMANDOS
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));



for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  client.commands.set(command.data.name, command);
}

// 📂 CARGAR EVENTOS
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const event = require(`./events/${file}`);
  client.on(event.name, (...args) => event.execute(...args, client));
}

client.once("ready", () => {
  console.log(`🚓 Bot listo como ${client.user.tag}`);
});

client.login(process.env.TOKEN);