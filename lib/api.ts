import axios from 'axios'
import type { AIPetGenerationRequest, AIPetGenerationResponse, TelegramUpdate } from '@/types'

// Telegram Bot API
export const telegramApi = {
  sendMessage: async (chatId: number, text: string, options?: any) => {
    const response = await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        ...options,
      }
    )
    return response.data
  },

  sendPhoto: async (chatId: number, photo: string, caption?: string, options?: any) => {
    const response = await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendPhoto`,
      {
        chat_id: chatId,
        photo,
        caption,
        parse_mode: 'HTML',
        ...options,
      }
    )
    return response.data
  },

  editMessageReplyMarkup: async (chatId: number, messageId: number, replyMarkup: any) => {
    const response = await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/editMessageReplyMarkup`,
      {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: replyMarkup,
      }
    )
    return response.data
  },

  answerCallbackQuery: async (callbackQueryId: string, text?: string) => {
    const response = await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`,
      {
        callback_query_id: callbackQueryId,
        text,
      }
    )
    return response.data
  },
}

// Stable Diffusion API (for pet image generation)
export const stabilityApi = {
  generateImage: async (prompt: string): Promise<string> => {
    const response = await axios.post(
      'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
      {
        text_prompts: [{ text: prompt }],
        cfg_scale: 7,
        height: 1024,
        width: 1024,
        samples: 1,
        steps: 20,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
        },
      }
    )

    const image = response.data.artifacts[0]
    return `data:image/png;base64,${image.base64}`
  },
}

// OpenAI API (for pet backstory and personality generation)
export const openaiApi = {
  generatePetDetails: async (prompt: string): Promise<{
    name: string
    description: string
    traits: string[]
    personality: string
  }> => {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a creative AI that generates unique virtual pet descriptions, names, traits, and personalities. Always respond with valid JSON.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        functions: [
          {
            name: 'generate_pet_details',
            description: 'Generate pet details including name, description, traits, and personality',
            parameters: {
              type: 'object',
              properties: {
                name: {
                  type: 'string',
                  description: 'A unique and creative name for the pet',
                },
                description: {
                  type: 'string',
                  description: 'A brief backstory and description of the pet',
                },
                traits: {
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Array of 3-5 unique traits or characteristics',
                },
                personality: {
                  type: 'string',
                  description: 'A description of the pet\'s personality',
                },
              },
              required: ['name', 'description', 'traits', 'personality'],
            },
          },
        ],
        function_call: { name: 'generate_pet_details' },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    )

    const functionCall = response.data.choices[0].message.function_call
    const args = JSON.parse(functionCall.arguments)
    return args
  },
}

// Webhook handler for Telegram updates
export const handleTelegramWebhook = async (update: TelegramUpdate) => {
  // This will be implemented in the API route
  console.log('Received Telegram update:', update)
}

