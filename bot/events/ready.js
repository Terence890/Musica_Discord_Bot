// bot/events/ready.js
const { Events } = require('discord.js');

module.exports = {
    name: Events.ClientReady, // Using Events enum for event names
    once: true, // This event should only run once
    execute(client) {
        console.log(\`Ready! Logged in as \${client.user.tag}\`);
        // You can add more actions here, like setting bot presence (activity status)
        // client.user.setActivity('Music | /play', { type: 'LISTENING' });
    },
};
