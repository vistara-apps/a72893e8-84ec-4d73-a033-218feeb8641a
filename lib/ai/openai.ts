import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generatePetPersonality(): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a creative writer specializing in pet personalities. Generate a unique and engaging personality description for a virtual pet."
        },
        {
          role: "user",
          content: "Generate a fun, unique personality for a virtual pet. Keep it to 2-3 sentences."
        }
      ],
      max_tokens: 150,
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content?.trim() || "A friendly and curious companion.";
  } catch (error) {
    console.error('Error generating pet personality:', error);
    return "A friendly and curious companion.";
  }
}

export async function generatePetBackstory(name: string, traits: string[]): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a creative storyteller. Generate engaging backstories for virtual pets."
        },
        {
          role: "user",
          content: `Create a short, engaging backstory for a pet named ${name} with these traits: ${traits.join(', ')}. Keep it to 3-4 sentences.`
        }
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content?.trim() || `${name} is a wonderful companion with a mysterious past.`;
  } catch (error) {
    console.error('Error generating pet backstory:', error);
    return `${name} is a wonderful companion with a mysterious past.`;
  }
}

