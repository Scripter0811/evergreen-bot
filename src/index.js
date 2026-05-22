const Discord = require('discord.js');
const chalk = require('chalk');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const webhook = require("./config/webhooks.json");
const webHooksArray = ['startLogs', 'shardLogs', 'errorLogs', 'dmLogs', 'voiceLogs', 'serverLogs', 'serverLogs2', 'commandLogs', 'consoleLogs', 'warnLogs', 'voiceErrorLogs', 'creditLogs', 'evalLogs', 'interactionLogs'];

if (process.env.WEBHOOK_ID && process.env.WEBHOOK_TOKEN) {
    for (const webhookName of webHooksArray) {
        webhook[webhookName].id = process.env.WEBHOOK_ID;
        webhook[webhookName].token = process.env.WEBHOOK_TOKEN;
    }
}

console.clear();
console.log(chalk.blue(chalk.bold(`System`)), (chalk.white(`>>`)), (chalk.green(`Starting Evergreen Bot`)), (chalk.white(`...`)));
console.log(`\u001b[0m`);
console.log(chalk.blue(chalk.bold(`System`)), (chalk.white(`>>`)), chalk.red(`Version ${require(require('path').resolve(__dirname, '../package.json')).version}`), (chalk.green(`loaded`)));
console.log(`\u001b[0m`);

require('./bot');

const consoleLogs = new Discord.WebhookClient({
    id: webhook.consoleLogs.id,
    token: webhook.consoleLogs.token,
});

const warnLogs = new Discord.WebhookClient({
    id: webhook.warnLogs.id,
    token: webhook.warnLogs.token,
});

process.on('unhandledRejection', error => {
    console.error('Unhandled promise rejection:', error);
    if (error) if (error.length > 950) error = error.slice(0, 950) + '... view console for details';
    if (error.stack) if (error.stack.length > 950) error.stack = error.stack.slice(0, 950) + '... view console for details';
    if (!error.stack) return;
    const embed = new Discord.EmbedBuilder()
        .setTitle(`🚨・Unhandled promise rejection`)
        .addFields([
            { name: "Error", value: error ? Discord.codeBlock(error) : "No error" },
            { name: "Stack error", value: error.stack ? Discord.codeBlock(error.stack) : "No stack error" }
        ]);
    consoleLogs.send({ username: 'Evergreen Bot Logs', embeds: [embed] }).catch(() => {
        console.log('Error sending unhandledRejection to webhook');
        console.log(error);
    });
});

process.on('warning', warn => {
    console.warn("Warning:", warn);
    const embed = new Discord.EmbedBuilder()
        .setTitle(`🚨・New warning found`)
        .addFields([{ name: `Warn`, value: `\`\`\`${warn}\`\`\`` }]);
    warnLogs.send({ username: 'Evergreen Bot Logs', embeds: [embed] }).catch(() => {
        console.log('Error sending warning to webhook');
        console.log(warn);
    });
});
