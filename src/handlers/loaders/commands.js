const Discord = require('discord.js');
const { REST } = require('discord.js');
const { Routes } = require('discord.js');
const chalk = require('chalk');
const fs = require('fs');
const { ApplicationCommand } = require('discord.js');

/**@param {Discord.Client} client */
module.exports = (client) => {
    const interactionLogs = new Discord.WebhookClient({
        id: client.webhooks.interactionLogs.id,
        token: client.webhooks.interactionLogs.token,
    });

    const commands = [];
    console.log(chalk.blue(chalk.bold(`System`)), (chalk.white(`>>`)), (chalk.green(`Loading commands`)), (chalk.white(`...`)))


    fs.readdirSync('./src/interactions').forEach(dirs => {
        const commandFiles = fs.readdirSync(`./src/interactions/${dirs}`).filter(files => files.endsWith('.js'));

        console.log(chalk.blue(chalk.bold(`System`)), (chalk.white(`>>`)), chalk.red(`${commandFiles.length}`), (chalk.green(`commands of`)), chalk.red(`${dirs}`), (chalk.green(`loaded`)));

        for (const file of commandFiles) {
            const command = require(`${process.cwd()}/src/interactions/${dirs}/${file}`);
            client.commands.set(command.data.name, command);
            commands.push(command.data);
        };
    });

    if (!process.env.DISCORD_TOKEN) {
        console.log(chalk.yellow(`[WARN]`), chalk.white(`>>`), chalk.yellow(`DISCORD_TOKEN not set — skipping slash command registration. Add it to .env to enable.`));
        return;
    }

    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

    (async () => {
        try {
            await rest.put(
                Routes.applicationCommands(client.config.discord.id),
                { body: commands },
            );
            console.log(chalk.blue(chalk.bold(`System`)), chalk.white(`>>`), chalk.green(`Successfully registered ${commands.length} slash commands.`));
        } catch (error) {
            console.log(chalk.yellow(`[WARN]`), chalk.white(`>>`), chalk.yellow(`Could not register slash commands: ${error.message}`));
        }
    })();
}

