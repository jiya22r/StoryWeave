import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

console.log('Environment loaded');
console.log('API Key from env:', process.env.GEMINI_API_KEY);
console.log('API Key length:', process.env.GEMINI_API_KEY?.length);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testStoryGeneration() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `Create an interactive story for children 6-10 based on this theme: "space adventure".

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

        console.log('\nSending request to Gemini API...');
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        console.log('\n✅ SUCCESS! Story generated!');
        console.log('\nRaw response:');
        console.log(text);

        // Try to parse it
        const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(cleaned);
        console.log('\n✅ Successfully parsed JSON!');
        console.log('Scene preview:', parsed.scene.substring(0, 100) + '...');
        console.log('Number of choices:', parsed.choices?.length);

    } catch (error) {
        console.log('\n❌ Error:', error.message);
        console.log('Full error:', error);
    }
}

testStoryGeneration();
