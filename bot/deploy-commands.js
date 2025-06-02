const { REST, Routes } = require('discord.js');
const config = require('./config');
const fs = require('node:fs');
const path = require('node:path');

const commands = [];
// Grab all the command files from the commands directory you created earlier
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

// Grab the SlashCommandBuilder#toJSON() output of each command's data for deployment
for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
        console.log(\`[INFO] Added command \${command.data.name} to deployment list.\`);
    } else {
        console.log(\`[WARNING] The command at \${filePath} is missing a required "data" or "execute" property and will not be deployed.\`);
    }
}

// Construct and prepare an instance of the REST module
const rest = new REST({ version: '10' }).setToken(config.token);

// and deploy your commands!
(async () => {
    if (!config.token || !config.applicationId) {
        console.error('Error: DISCORD_TOKEN or APPLICATION_ID is missing in config.js or .env file.');
        console.log('Please ensure these are correctly set. Commands will not be deployed.');
        process.exit(1);
    }

    try {
        console.log(\`Started refreshing \${commands.length} application (/) commands.\`);

        // The put method is used to fully refresh all commands in the guild with the current set
        // For global commands, use Routes.applicationCommands(config.applicationId)
        // For guild-specific commands (recommended for testing), use:
        // Routes.applicationGuildCommands(config.applicationId, 'YOUR_GUILD_ID_HERE')
        // You'll need to get a Guild ID (server ID) for testing.
        
        // Using global command deployment for now.
        // Replace with Routes.applicationGuildCommands for faster updates during development/testing.
        const data = await rest.put(
            Routes.applicationCommands(config.applicationId),
            { body: commands },
        );

        console.log(\`Successfully reloaded \${data.length} application (/) commands globally.\`);
    } catch (error) {
        // And of course, make sure you catch and log any errors!
        console.error(error);
    }
})();
