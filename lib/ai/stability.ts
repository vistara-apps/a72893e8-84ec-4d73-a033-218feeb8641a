export async function generatePetImage(prompt: string): Promise<string> {
  try {
    const response = await fetch('https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${process.env.STABILITY_API_KEY}`,
      },
      body: JSON.stringify({
        text_prompts: [
          {
            text: prompt,
            weight: 1,
          },
        ],
        cfg_scale: 7,
        height: 1024,
        width: 1024,
        samples: 1,
        steps: 30,
      }),
    });

    if (!response.ok) {
      throw new Error(`Stability API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.artifacts && data.artifacts.length > 0) {
      // In a real implementation, you'd upload this to a storage service
      // For now, return a placeholder URL
      return `data:image/png;base64,${data.artifacts[0].base64}`;
    }

    throw new Error('No image generated');
  } catch (error) {
    console.error('Error generating pet image:', error);
    // Return a placeholder image URL
    return 'https://via.placeholder.com/512x512?text=Pet+Image';
  }
}

export function generatePetImagePrompt(traits: string[]): string {
  const basePrompt = "A cute, cartoon-style virtual pet";
  const traitPrompt = traits.join(', ');
  return `${basePrompt} with ${traitPrompt}, digital art, vibrant colors, friendly expression`;
}

