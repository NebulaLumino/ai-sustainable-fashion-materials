import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com/v1',
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { productType, currentMaterials, budget, focusArea } = await request.json();

    const prompt = `You are a sustainable fashion materials expert. Generate a comprehensive sustainable materials guide for a ${productType}.

Current materials being used: ${currentMaterials || 'Not specified'}
Budget level: ${budget}
Focus area: ${focusArea}

Respond ONLY with valid JSON (no markdown formatting), with this exact structure:
{
  "materials": ["material1", "material2", ...],
  "environmentalImpact": "detailed analysis of environmental impact...",
  "certifications": ["certification1", "certification2", ...],
  "alternatives": ["conventional material to replace", ...],
  "sourcingTips": "practical sourcing and procurement tips...",
  "lifecycleAnalysis": "complete lifecycle analysis from raw material to end of life...",
  "careInstructions": "care instructions and end-of-life recommendations..."
}

Make the content detailed, practical, and specific to ${productType}.`;

    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'You are a sustainable fashion materials expert. Generate detailed, practical guides in JSON format only.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || '';

    return NextResponse.json({ result });
  } catch (error) {
    console.error('Error generating guide:', error);
    return NextResponse.json(
      { error: 'Failed to generate guide' },
      { status: 500 }
    );
  }
}
