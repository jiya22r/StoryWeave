import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testModel() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent("Say hello in one sentence!");
        const text = result.response.text();
        console.log('✅ SUCCESS with gemini-2.5-flash!');
        console.log('Response:', text);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }
}

testModel();
