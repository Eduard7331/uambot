const Discord = require("discord.js");
const config = require("./config.json");

const client = new Discord.Client({
  intents: [
    Discord.Intents.FLAGS.GUILDS,
    Discord.Intents.FLAGS.GUILD_MEMBERS,
    Discord.Intents.FLAGS.GUILD_MESSAGES
  ]
});

// cand e botu gata de run
client.once('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// ping test(daca e nevoie)
client.on('messageCreate', message => {
  if (message.content === '!ping') {
    message.reply('Pong!');
  }
});

// autorole cfg
client.on('guildMemberAdd', member => {
  const guild = client.guilds.cache.get(config.SERVER_ID);
  const role = member.guild.roles.cache.get(config.ROLE_ID);
  if (guild && role) {
    member.roles.add(role).catch(console.error);
  }
});

client.login(config.BOT_TOKEN);