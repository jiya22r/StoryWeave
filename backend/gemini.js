import { GoogleGenerativeAI } from "@google/generative-ai";
import { getDemoStory, getDemoContinuation } from './demo-stories.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Demo mode flag - set to true to use demo stories
const DEMO_MODE = true; // Enabled permanently - no billing required

// Generate initial story
export async function generateStory(theme, ageGroup) {
  // Use demo mode if API key is invalid or missing
  if (DEMO_MODE) {
    console.log('📚 Demo Mode: Using pre-written story for theme:', theme);
    const demoStory = getDemoStory(theme);
    return {
      ...demoStory,
      imagePrompt: `A beautiful children's book illustration of: ${demoStory.sceneDescription}`
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Create an interactive story for ${ageGroup} based on this theme: "${theme}".

Requirements:
- Write the opening scene (3-4 paragraphs)
- End with a decision point
- Provide 2-3 choices for what happens next
- Make it age-appropriate and engaging
- Include vivid descriptions for illustrations

Format your response as JSON:
{
  "scene": "story text here",
  "sceneDescription": "detailed visual description for illustration",
  "choices": [
    {"text": "choice 1", "id": "A"},
    {"text": "choice 2", "id": "B"}
  ]
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Clean up response (remove markdown code blocks if present)
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.log('⚠️ API Error, falling back to demo mode:', error.message);
    const demoStory = getDemoStory(theme);
    return {
      ...demoStory,
      imagePrompt: `A beautiful children's book illustration of: ${demoStory.sceneDescription}`
    };
  }
}

// Continue story based on choice
export async function continueStory(previousScene, choice, theme) {
  // Use demo mode if API key is invalid or missing
  if (DEMO_MODE) {
    console.log('📚 Demo Mode: Generating continuation for choice:', choice);
    const demoContinuation = getDemoContinuation(choice);
    return {
      ...demoContinuation,
      imagePrompt: `A beautiful children's book illustration of: ${demoContinuation.sceneDescription}`
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Continue this story based on the reader's choice.

Previous scene: ${previousScene}
Reader chose: ${choice}
Original theme: ${theme}

Write the next scene (3-4 paragraphs) and provide new choices.

Format as JSON:
{
  "scene": "continuation text",
  "sceneDescription": "visual description for illustration",
  "choices": [
    {"text": "choice 1", "id": "A"},
    {"text": "choice 2", "id": "B"}
  ],
  "isEnding": false
}

If this should be the story's ending, set "isEnding": true and don't include choices.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.log('⚠️ API Error, falling back to demo mode:', error.message);
    const demoContinuation = getDemoContinuation(choice);
    return {
      ...demoContinuation,
      imagePrompt: `A beautiful children's book illustration of: ${demoContinuation.sceneDescription}`
    };
  }
}

// Generate illustration description (we'll use this for image generation)
export async function generateIllustration(sceneDescription) {
  // In demo mode, just return a simple prompt
  if (DEMO_MODE) {
    return `A beautiful children's book illustration of: ${sceneDescription}`;
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Create a detailed image generation prompt for this scene: "${sceneDescription}"
  
Make it suitable for Nano Banana Pro image generation. Include:
- Art style (children's book illustration, watercolor, etc.)
- Key visual elements
- Color palette
- Mood/atmosphere

Return ONLY the image prompt, nothing else.`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    // Fallback if API fails
    return `A beautiful children's book illustration of: ${sceneDescription}`;
  }
}