// Import necessary discord.js classes
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');
const config = require('./config');

// Create a new Client instance
// We need to specify the intents our bot will use.
// For a basic bot, Guilds and GuildMessages are common.
// Refer to the Discord.js guide for more intents: 
// https://discordjs.guide/popular-topics/intents.html#gateway-intents
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,          // Required to receive guild-related events (like when the bot joins or leaves a server)
        GatewayIntentBits.GuildMessages,   // Required to receive message-related events in guilds (if you were using message commands)
        GatewayIntentBits.GuildVoiceStates // Required for voice channel operations (joining, speaking, etc.)
        // Add other intents as needed for your bot's features
    ]
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    // Set a new item in the Collection with the key as the command name and the value as the exported module
    if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
        console.log(\`[INFO] Loaded command: \${command.data.name}\`);
    } else {
        console.log(\`[WARNING] The command at \${filePath} is missing a required "data" or "execute" property.\`);
    }
}

// Load event files
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const event = require(filePath);
    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args));
    } else {
        client.on(event.name, (...args) => event.execute(...args));
    }
    console.log(\`[INFO] Loaded event: \${event.name}\`);
}

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
        console.error(\`No command matching \${interaction.commandName} was found.\`);
        await interaction.reply({ content: 'Error: Command not found.', ephemeral: true });
        return;
    }

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(\`Error executing \${interaction.commandName}\`, error);
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
        } else {
            await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    }
});

// Log in to Discord with your client's token
if (config.token) {
    client.login(config.token)
        .catch(error => {
            console.error('Failed to log in:', error);
            console.log('Please ensure your DISCORD_TOKEN is correctly set in the .env file in the project root.');
            process.exit(1); // Exit if login fails
        });
} else {
    console.error('Error: DISCORD_TOKEN not found. Please set it in the .env file in the project root.');
    process.exit(1); // Exit if no token is found
}

// Optional: Log any errors that occur
client.on('error', console.error);
