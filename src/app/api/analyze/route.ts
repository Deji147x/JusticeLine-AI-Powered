import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { z } from "zod";

// Define the schema for the legal analysis
const analysisSchema = z.object({
    issue: z.string().describe("The main legal issue, e.g., 'Wage Theft'"),
    statutes: z.array(z.string()).describe("List of relevant laws or statutes"),
    severity: z.enum(["Low", "Medium", "High"]).describe("Severity of the violation"),
    summary: z.string().describe("A professional legal summary of the incident"),
    recommended_action: z.string().describe("Immediate next step for the worker"),
});

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        // Check if API key is configured
        if (!process.env.OPENAI_API_KEY) {
            console.log("No OPENAI_API_KEY found. Returning simulated response.");
            // Return high-fidelity mock data if no key is present
            return new Response(JSON.stringify({
                issue: "Wage Theft / Overtime Violation (SIMULATED)",
                statutes: ["FLSA Section 207", "NY Labor Law Article 6"],
                severity: "High",
                summary: `(SIMULATED AI RESPONSE) The worker reports unpaid overtime wages for work performed. The employer explicitly denied obligation to pay overtime rates, which potentially violates Fair Labor Standards Act provisions regarding time-and-a-half pay for hours over 40.`,
                recommended_action: "File form WH-4 with Department of Labor immediately."
            }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }

        // Call OpenAI
        const result = await generateObject({
            model: openai("gpt-4o"),
            schema: analysisSchema,
            prompt: `
        You are an expert labor rights attorney and organizer. 
        Analyze the following worker story and extract the legal violations. 
        Be precise, citing specific US federal or general state labor laws where applicable.
        
        Worker Story: "${text}"
      `,
        });

        return new Response(JSON.stringify(result.object), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error("AI Analysis Error:", error);
        return new Response(JSON.stringify({ error: "Failed to process narrative." }), { status: 500 });
    }
}
