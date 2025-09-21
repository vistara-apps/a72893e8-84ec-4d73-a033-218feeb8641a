import TelegramBot from 'node-telegram-bot-api';

const botToken = process.env.TELEGRAM_BOT_TOKEN;
if (!botToken) {
  throw new Error('TELEGRAM_BOT_TOKEN is required');
}

export const bot = new TelegramBot(botToken, { polling: false });

export async function sendMessage(chatId: string | number, text: string, options?: any) {
  try {
    return await bot.sendMessage(chatId, text, options);
  } catch (error) {
    console.error('Error sending Telegram message:', error);
    throw error;
  }
}

export async function sendPhoto(chatId: string | number, photo: string | Buffer, options?: any) {
  try {
    return await bot.sendPhoto(chatId, photo, options);
  } catch (error) {
    console.error('Error sending Telegram photo:', error);
    throw error;
  }
}

export async function sendInlineKeyboard(chatId: string | number, text: string, keyboard: any[][]) {
  const options = {
    reply_markup: {
      inline_keyboard: keyboard
    }
  };
  return await sendMessage(chatId, text, options);
}

