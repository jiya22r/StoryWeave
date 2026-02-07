import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateStory, continueStory, generateIllustration } from './gemini.js';

dotenv.config();

// Debug: Check if API key is loaded
console.log('🔍 Debug: API Key loaded:', process.env.GEMINI_API_KEY ? 'YES' : 'NO');
console.log('🔍 Debug: API Key length:', process.env.GEMINI_API_KEY?.length);
console.log('🔍 Debug: API Key preview:', process.env.GEMINI_API_KEY?.substring(0, 10) + '...');


const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Generate initial story
app.post('/api/story/generate', async (req, res) => {
  try {
    const { theme, ageGroup } = req.body;

    if (!theme) {
      return res.status(400).json({ error: 'Theme is required' });
    }

    const story = await generateStory(theme, ageGroup || 'children 6-10');

    // Generate illustration prompt
    const imagePrompt = await generateIllustration(story.sceneDescription);
    story.imagePrompt = imagePrompt;

    res.json(story);
  } catch (error) {
    console.error('Error generating story:', error);
    res.status(500).json({ error: 'Failed to generate story', details: error.message });
  }
});

// Continue story
app.post('/api/story/continue', async (req, res) => {
  try {
    const { previousScene, choice, theme } = req.body;

    const continuation = await continueStory(previousScene, choice, theme);

    // Generate illustration prompt
    const imagePrompt = await generateIllustration(continuation.sceneDescription);
    continuation.imagePrompt = imagePrompt;

    res.json(continuation);
  } catch (error) {
    console.error('Error continuing story:', error);
    res.status(500).json({ error: 'Failed to continue story', details: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});