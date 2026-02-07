import fetch from 'node-fetch';

async function testDemoMode() {
    try {
        console.log('🧪 Testing demo mode...\n');

        const response = await fetch('http://localhost:5000/api/story/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                theme: 'ghost and girl',
                ageGroup: 'children 6-10'
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();

        console.log('✅ SUCCESS! Demo mode is working!\n');
        console.log('📖 Story preview:', data.scene.substring(0, 150) + '...\n');
        console.log('🎯 Number of choices:', data.choices.length);
        console.log('🎨 Image prompt:', data.imagePrompt ? 'Generated' : 'Missing');

    } catch (error) {
        console.error('❌ ERROR:', error.message);
    }
}

testDemoMode();
