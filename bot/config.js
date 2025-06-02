require('dotenv').config({ path: '../.env' }); // Load .env file from the root directory

module.exports = {
    token: process.env.DISCORD_TOKEN,
    applicationId: process.env.APPLICATION_ID,
    // You can add other configurations here later
    // For example, a prefix for legacy commands if you decide to support them:
    // prefix: '!', 
};
