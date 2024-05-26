import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text || text.length === 0) {
            return NextResponse.json({ error: 'Text is required.' }, { status: 400 });
        }

        if (text.length > 5000) {
            return NextResponse.json({ error: 'Text exceeds the 5,000 character limit.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                cards: [
                    { question: "What is Photosynthesis?", answer: "The process by which plants use sunlight to synthesize foods from carbon dioxide and water." },
                    { question: "What is the powerhouse of the cell?", answer: "The Mitochondria." },
                    { question: "Mock Question 3?", answer: "Mock Answer 3." }
                ]
            });
        }

        const systemPrompt = \`You are an educational assistant. 
        Read the provided text and extract up to 10 key concepts into flashcards.
        Output MUST be in strict JSON format matching this schema:
        {
          "cards": [
            { "question": "Clear, concise question", "answer": "Clear, concise answer" }
          ]
        }\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: \`Generate flashcards from the following text:\\n\\n\${text}\` }
            ],
            temperature: 0.3,
        });

        const content = response.choices[0].message.content || '{"cards": []}';
        const parsed = JSON.parse(content);

        return NextResponse.json({ cards: parsed.cards });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
