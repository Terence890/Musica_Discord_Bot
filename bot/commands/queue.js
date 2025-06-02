const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('queue')
        .setDescription('Shows the current music queue.'),
    async execute(interaction) {
        await interaction.reply('Here is the queue: (Not implemented yet!)');
    },
};
