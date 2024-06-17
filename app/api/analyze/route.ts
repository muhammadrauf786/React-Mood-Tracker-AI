import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: 'Journal text is required.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                score: 4, // 1 to 5 scale for calendar heatmap
                emotion_tag: "Hopeful",
                ai_reply: "It sounds like you had a very productive and positive day. Keep that momentum going, but remember to take breaks!"
            });
        }

        const systemPrompt = \`You are an empathetic AI journaling assistant.
        Analyze the user's journal entry.
        
        Provide your analysis strictly as JSON matching this schema:
        {
            "score": number, // 0 (very negative) to 4 (very positive)
            "emotion_tag": "string", // One word predominant emotion (e.g., Joy, Anxiety, Frustration, Calm)
            "ai_reply": "string" // A supportive, empathetic 1-2 sentence reflection for the user.
        }
        \`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: text }
            ],
            temperature: 0.5,
        });

        const content = response.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);

        // Ensure score is between 0 and 4 for the activity calendar
        let safeScore = typeof parsed.score === 'number' ? Math.round(parsed.score) : 2;
        if (safeScore < 0) safeScore = 0;
        if (safeScore > 4) safeScore = 4;

        return NextResponse.json({
            ...parsed,
            score: safeScore
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
