import axios from 'axios';

async function testAPI() {
    try {
        console.log('Testing story generation API...');
        const response = await axios.post('http://localhost:5000/api/story/generate', {
            theme: 'ghost and girl',
            ageGroup: 'children 6-10'
        });

        console.log('✅ SUCCESS!');
        console.log('Story:', response.data.scene.substring(0, 100) + '...');
        console.log('Choices:', response.data.choices.length);
    } catch (error) {
        console.error('❌ ERROR:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

testAPI();
