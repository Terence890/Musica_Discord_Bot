const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Plays a song or adds it to the queue.')
        .addStringOption(option =>
            option.setName('song')
                .setDescription('The name or URL of the song')
                .setRequired(true)),
    async execute(interaction) {
        const song = interaction.options.getString('song');
        await interaction.reply(`Okay, I'll pretend to play: \`${song}\` (Not implemented yet!)`);
    },
};
