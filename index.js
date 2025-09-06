 const TelegramBot  = require('node-telegram-bot-api')
const axios = require('axios');
 const dotenv = require('dotenv');
    dotenv.config();
 const bot = new TelegramBot (process.env.TELEGRAM_TOKEN, {polling: true});
//bot.on('message', (option) => {
   // console.log('message recived on the bot ',option);

    //bot.sendMessage(option.chat.id, 'Hello this is a joke bot');
// });

// joke api
bot.onText(/\/joke/, async (option) => {
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');

    console.log(response);

    const setup = response.data.setup;
    const punchline = response.data.punchline;

    bot.sendMessage(option.chat.id, `${setup} ... ${punchline}`);
});