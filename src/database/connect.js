const mongoose = require('mongoose');
const chalk = require('chalk');

async function connect() {
  if (!process.env.MONGO_TOKEN) {
    console.log(chalk.yellow(`[WARN]`), chalk.white(`>>`), chalk.yellow(`MONGO_TOKEN not set — database features unavailable until you add it to .env`));
    return;
  }

  mongoose.set('strictQuery', false);

  console.log(chalk.blue(chalk.bold(`Database`)), (chalk.white(`>>`)), chalk.red(`MongoDB`), chalk.green(`is connecting...`))
  await mongoose.connect(process.env.MONGO_TOKEN, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).then(() => {
    console.log(chalk.blue(chalk.bold(`Database`)), (chalk.white(`>>`)), chalk.red(`MongoDB`), chalk.green(`is ready!`))
  }).catch((err) => {
    console.log(chalk.red(`[ERROR]`), chalk.white(`>>`), chalk.red(`MongoDB`), chalk.white(`>>`), chalk.red(`Failed to connect!`), chalk.white(`>>`), chalk.red(`Error: ${err}`))
    console.log(chalk.yellow(`[WARN]`), chalk.white(`>>`), chalk.yellow(`Continuing without database — some commands will not work.`))
  })

  mongoose.connection.on("error", (err) => {
    console.log(chalk.red(`[ERROR]`), chalk.white(`>>`), chalk.red(`Database`), chalk.white(`>>`), chalk.red(`Error: ${err}`))
  });
  return;
}

module.exports = async () => await connect()