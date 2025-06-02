const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('volume')
        .setDescription('Sets the playback volume.')
        .addIntegerOption(option =>
            option.setName('level')
                .setDescription('Volume level (0-100)')
                .setRequired(true)
                .setMinValue(0)
                .setMaxValue(100)), // Discord typically handles validation for min/max for integer options
    async execute(interaction) {
        const level = interaction.options.getInteger('level');
        await interaction.reply(`Volume set to ${level}%! (Not implemented yet!)`);
    },
};
