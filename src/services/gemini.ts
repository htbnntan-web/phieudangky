/**
 * Frontend Gemini service to interact with the backend API.
 * Calls /api/gemini using fetch as recommended.
 */
export async function generateGeminiText(prompt: string): Promise<string> {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.text || "";
  } catch (error) {
    console.error("Error in generateGeminiText frontend service:", error);
    throw error;
  }
}
