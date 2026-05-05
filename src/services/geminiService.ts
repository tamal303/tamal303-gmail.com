import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const getFinancialAdvice = async (userData: any, transactions: any[], question?: string) => {
  const context = `
    User Profile:
    - Monthly Income: ${userData.monthlyIncome} BDT
    - Income Type: ${userData.incomeType}
    - Fixed Expenses: ${userData.fixedExpenses || 0} BDT
    - Financial Goal: ${userData.financialGoal}

    Recent Transactions (Last 10):
    ${transactions.slice(0, 10).map(t => `- ${t.type.toUpperCase()}: ${t.amount} BDT (${t.category}) ${t.type === 'expense' ? (t.isWant ? '[WANT]' : '[NEED]') : ''}`).join('\n')}

    Question/Focus: ${question || 'General financial health review and decision support for a person in Bangladesh.'}
  `;

  const prompt = `
    You are "Money Master", a financial advisor for Bangladesh.
    Based on the following data, provide concise, actionable advice in a supportive tone.
    Focus on daily decision making (e.g., "Can I afford this?", "How to save more?").
    Use simple English and occasional Bangla words (transliterated or script) to make it relatable.
    Keep the response under 300 words and use Markdown formatting.
    ${context}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Advice Error:", error);
    return "Something went wrong while getting advice. Please try again.";
  }
};
