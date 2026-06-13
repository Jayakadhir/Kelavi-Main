import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

// Simple question improvement without API (fallback)
function improveQuestionLocally(question: string): string {
  // Capitalize first letter
  let improved = question.trim();
  if (improved.length > 0) {
    improved = improved.charAt(0).toUpperCase() + improved.slice(1);
  }
  
  // Ensure it ends with a question mark
  if (!improved.endsWith("?")) {
    improved += "?";
  }
  
  return improved;
}

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    if (!question || !question.trim()) {
      return Response.json(
        { error: "Question is required" },
        { status: 400 }
      );
    }

    // Try to use Gemini API if key is available
    if (apiKey && apiKey.trim().length > 0) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        // Use gemini-1.5-flash which has better free tier support
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `You are a helpful assistant that improves questions to make them clearer, more specific, and more likely to get good answers. 

Given the following question, improve it by:
1. Making it more specific and clear
2. Fixing any grammar or spelling errors
3. Adding relevant context if needed
4. Keeping it concise

Original question: "${question}"

Respond with ONLY the improved question text, nothing else.`;

        const result = await model.generateContent(prompt);
        const improvedQuestion = result.response.text();
        console.log(improvedQuestion);

        return Response.json({
          improved: improvedQuestion.trim(),
          source: "gemini",
        });
      } catch (apiError) {
        console.error("Gemini API error, falling back to local improvement:", apiError);
        // Fall back to local improvement
      }
    }

    // Fallback: improve question locally
    const improvedQuestion = improveQuestionLocally(question);

    return Response.json({
      improved: improvedQuestion,
      source: "local",
    });
  } catch (error) {
    console.error("Improve question error:", error);
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to improve question",
      },
      { status: 500 }
    );
  }
}
