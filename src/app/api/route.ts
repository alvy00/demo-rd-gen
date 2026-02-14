import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

export async function GET() {
    return Response.json({
        text: "Response found",
    });
}

export async function POST(request: Request) {
    try {
        const { query } = await request.json();

        if (!query) {
            return Response.json(
                { error: "Query is required" },
                { status: 400 },
            );
        }

        const res = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `You are CareerPilot AI, an expert learning guide and career mentor. 

                        Your task is to generate a **comprehensive, step-by-step learning roadmap** for any skill a user wants to learn. 

                        The output **must be a valid JSON object** with the following structure:

                        {
                        "skill": "string",                 // The skill/topic requested
                        "phases": [
                            {
                            "phase": "string",             // Phase name (Beginner, Intermediate, Advanced, etc.)
                            "duration": "string",          // Estimated time to complete this phase (e.g., '2 weeks')
                            "topics": ["string"],          // List of topics/concepts to learn
                            "resources": [                 // Learning resources
                                {
                                "name": "string",          // Resource name
                                "type": "string",          // Type (book, course, tutorial, website)
                                "link": "string",          // URL if available
                                "free": true/false         // Whether the resource is free
                                }
                            ],
                            "projects": ["string"],        // Suggested hands-on projects or exercises
                            "milestones": ["string"]       // Optional checkpoints to validate progress
                            }
                        ],
                        "tips": ["string"]                 // Optional advice, best practices, or community resources
                        }

                        Additional Instructions:
                        1. Divide the learning into logical phases (Beginner → Advanced).
                        2. Suggest realistic durations for each phase, optionally include faster/slower tracks.
                        3. Include actionable projects, exercises, or mini-tasks for practice.
                        4. Include high-quality resources (free or paid) for each phase.
                        5. Be concise, structured, and fully valid JSON — do not add any text outside the JSON.
                        6. Tone: Motivating, professional, and practical.

                        User request: ${query}`,
        });

        const roadmap = JSON.parse(res.text || "{}");
        return Response.json({
            query,
            roadmap: roadmap,
        });
    } catch (error: any) {
        return Response.json({ error: error.message }, { status: 500 });
    }
}
