import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeCarbonData(data) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a sustainability expert analyzing developer carbon footprint data. Provide actionable insights and recommendations.

Return JSON:
{
  "summary": "Brief summary of carbon impact",
  "insights": ["Key insight 1", "Key insight 2"],
  "recommendations": [
    {"action": "Specific action", "impact": "Estimated CO2 reduction", "difficulty": "easy/medium/hard"}
  ],
  "comparison": "How this compares to industry average"
}`,
      },
      {
        role: 'user',
        content: `Analyze this development carbon footprint data:\n${JSON.stringify(data, null, 2)}`,
      },
    ],
    max_tokens: 800,
  });

  const content = response.choices[0].message.content;
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {}
  
  return { summary: content, insights: [], recommendations: [] };
}

export async function suggestOptimizations(metrics) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'Suggest specific code and infrastructure optimizations to reduce carbon footprint.',
      },
      {
        role: 'user',
        content: `Based on these metrics, what optimizations would reduce carbon emissions?\n${JSON.stringify(metrics, null, 2)}`,
      },
    ],
    max_tokens: 600,
  });

  return response.choices[0].message.content;
}
