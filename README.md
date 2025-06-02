# Discord Music Bot (Sonorama)

A cool music bot for Discord.

## Maintained By

- Terence

Features will be added as per the roadmap.

## Prerequisites

Before you can run Sonorama, you'll need a few things:

1.  **Node.js:** You need Node.js installed on your system to run the bot. You can download it from [nodejs.org](https://nodejs.org/).
2.  **Discord Account:** You'll need a Discord account to interact with the bot and for the bot to connect to Discord.
3.  **Discord Application and Bot User:**
    *   Go to the [Discord Developer Portal](https://discord.com/developers/applications).
    *   Create a new application.
    *   Within your application, navigate to the "Bot" tab and create a new bot user. You will need the token generated for this bot user to run Sonorama.

## Obtaining Discord Credentials

To run Sonorama, you need two crucial pieces of information from the Discord Developer Portal: the **Bot Token** and the **Application ID**. Here's how to find them:

1.  **Navigate to the Discord Developer Portal:** Open your web browser and go to [discord.com/developers/applications](https://discord.com/developers/applications). You might need to log in with your Discord account.

2.  **Create or Select Your Application:**
    *   If you haven't already, click the "New Application" button, give your application a name, and click "Create".
    *   If you have an existing application you want to use, simply click on it from the list.

3.  **Add a Bot to Your Application:**
    *   Once you're on your application's page, click on the "Bot" tab in the left-hand navigation menu.
    *   Click the "Add Bot" button and confirm by clicking "Yes, do it!".

4.  **Copy Your Bot Token:**
    *   On the Bot page, you will see a section for your bot's username and a "TOKEN" section.
    *   Click the "Copy" button under the token. This is your **Bot Token** (referred to as `DISCORD_TOKEN` in `bot/config.js`).
    *   **Important:** Treat your Bot Token like a password. Do not share it publicly!

5.  **Copy Your Application ID:**
    *   Navigate back to the "General Information" tab in the left-hand navigation menu.
    *   Here you will find the "APPLICATION ID". Click the "Copy" button next to it. This is your **Application ID** (referred to as `APPLICATION_ID` in `bot/config.js`).

## Creating the .env File

After obtaining your **Bot Token** and **Application ID**, you need to store them in a file named `.env` at the root of the Sonorama project.

1.  **Create the file:** In the main directory of the project, create a new file named `.env`.

2.  **Add your credentials:** Open the `.env` file and add the following lines, replacing `your_bot_token_here` and `your_application_id_here` with the actual credentials you copied from the Discord Developer Portal:

    ```env
    DISCORD_TOKEN=your_bot_token_here
    APPLICATION_ID=your_application_id_here
    ```

3.  **Important Security Note:** The `.env` file contains sensitive information and should **never** be committed to version control (e.g., Git). The project's `.gitignore` file is already configured to ignore `.env`, so you don't need to worry about accidentally committing it if you've pulled the latest changes.

## Installing Dependencies

Once you have the prerequisites set up and your `.env` file created, you need to install the project's dependencies.

1.  **Navigate to the project root:** Open your terminal or command prompt and change your directory to the root folder of the Sonorama project.

2.  **Install packages:** Run the following command:

    ```bash
    npm install
    ```

    This command reads the `package.json` file and downloads all the necessary Node.js packages (dependencies and devDependencies) required for Sonorama to run.

## Running the Bot

After installing the dependencies, you can start the bot.

1.  **Navigate to the project root:** If you're not already there, open your terminal or command prompt and ensure you are in the root folder of the Sonorama project.

2.  **Start the bot:** Run the following command:

    ```bash
    node bot/index.js
    ```

    If everything is configured correctly and the bot starts successfully, you should see a message in your console similar to: `Ready! Logged in as YourBotName#1234`. This message comes from the `bot/events/ready.js` file.

## Adding the Bot to Your Server

To use Sonorama, you need to invite it to your Discord server.

1.  **Go to the Discord Developer Portal:** Open [discord.com/developers/applications](https://discord.com/developers/applications) and select your application.

2.  **Open the URL Generator:** In the left-hand navigation menu, go to "OAuth2" and then select "URL Generator".

3.  **Select Scopes:** In the "Scopes" section, check the following:
    *   `bot`
    *   `applications.commands` (This is important for slash commands to work)

4.  **Select Bot Permissions:** In the "Bot Permissions" section that appears after selecting the `bot` scope, choose the permissions Sonorama needs to function correctly. For a music bot, these generally include:
    *   **Send Messages:** To send information, responses, and queue details.
    *   **Embed Links:** Often used by music bots to display song information.
    *   **Read Message History:** May be needed for some command interactions.
    *   **Connect:** To join voice channels.
    *   **Speak:** To play audio in voice channels.
    *   **Use Voice Activity:** Allows the bot to detect when others are speaking (though often managed by the bot itself).
    *   You might want to add other permissions like "Manage Messages" if you want the bot to be able to delete its own messages or user commands. Adjust these as per your server's needs and the bot's functionality.

5.  **Copy the Generated URL:** Scroll down and you'll find a "Generated URL". Click the "Copy" button.

6.  **Invite the Bot:** Paste the copied URL into your web browser. Select the server you want to add the bot to from the dropdown menu, click "Continue", review the permissions, and then click "Authorize".

7.  **Confirmation:** If successful, the bot should now appear in your server's member list.
