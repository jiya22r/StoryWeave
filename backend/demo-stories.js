// Demo/Mock story data for testing without API key
export const demoStories = {
    'space adventure': {
        scene: `Captain Maya stood on the bridge of the starship Odyssey, gazing at the swirling purple nebula ahead. Her crew had been exploring the outer reaches of the galaxy for three months, and this was their most exciting discovery yet.\n\n"Captain, we're detecting unusual energy readings from inside the nebula," reported her science officer, Zeke. "It could be an ancient alien artifact."\n\nMaya's heart raced with excitement. This could be the discovery of a lifetime! But the nebula was also dangerous—its gravitational forces could tear the ship apart if they weren't careful.\n\nThe crew looked to her, waiting for orders. What should they do?`,
        sceneDescription: 'A futuristic spaceship approaching a magnificent purple nebula filled with swirling cosmic clouds and mysterious glowing lights',
        illustrationUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80', // Purple space nebula
        choices: [
            { text: 'Navigate carefully into the nebula to investigate', id: 'A' },
            { text: 'Send a probe first to gather more data', id: 'B' },
            { text: 'Try to communicate with any potential life forms', id: 'C' }
        ]
    },
    'magical forest': {
        scene: `Deep in the heart of the Enchanted Woods, where ancient trees whispered secrets and fireflies danced like tiny stars, lived a young explorer named River. The forest was said to be home to magical creatures and hidden treasures.\n\nOne misty morning, River discovered a glowing pathway made of luminescent mushrooms leading deeper into the woods. The path pulsed with a gentle blue-green light, inviting them forward.\n\nAs River followed the path, they heard beautiful music—like wind chimes mixed with birdsong. Around a bend, they found a clearing where a magnificent tree stood, its branches covered in glowing flowers.\n\nA friendly fox with silver fur appeared. "Welcome, brave explorer," it said. "The Forest Guardian has been expecting you. Will you help us save the magic of these woods?"`,
        sceneDescription: 'A magical forest with glowing mushrooms, luminescent trees, fireflies, and a silver fox in a mystical clearing',
        illustrationUrl: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80', // Magical forest
        choices: [
            { text: 'Accept the quest to help the Forest Guardian', id: 'A' },
            { text: 'Ask the fox to explain what\'s threatening the forest', id: 'B' },
            { text: 'Follow the fox deeper into the magical woods', id: 'C' }
        ]
    },
    'underwater': {
        scene: `Beneath the sparkling waves of the Crystal Ocean, in a kingdom built of coral and pearls, lived a curious young mer-child named Coral. Today was special—it was the day of the Great Tide Festival, when sea creatures from all over the ocean gathered to celebrate.\n\nCoral swam through schools of rainbow fish, past giant sea turtles, and around dancing jellyfish. But something caught their eye—a mysterious golden shell half-buried in the sand, glowing with an inner light.\n\nWhen Coral picked it up, the shell opened to reveal a tiny seahorse made of pure light. "Thank you for freeing me!" it squeaked. "I'm a messenger from the Deep Blue Palace. The Ocean Queen needs help—the magical Pearl of Tides has been stolen!"\n\nCoral's heart raced. This was the adventure they'd always dreamed of! What should they do?`,
        sceneDescription: 'An underwater kingdom with colorful coral, swimming fish, jellyfish, and a glowing magical shell with a light seahorse',
        illustrationUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80', // Underwater scene
        choices: [
            { text: 'Volunteer to help find the Pearl of Tides', id: 'A' },
            { text: 'Ask the seahorse who might have stolen it', id: 'B' },
            { text: 'Swim to the Deep Blue Palace immediately', id: 'C' }
        ]
    },
    'default': {
        scene: `Once upon a time, in a land of endless possibilities, a great adventure was about to begin. The sun was setting over rolling hills, painting the sky in shades of orange and pink.\n\nOur hero stood at a crossroads, knowing that the choice they made today would change everything. To the left, a mysterious forest whispered secrets. To the right, a gleaming city promised excitement. Straight ahead, a mountain path led to unknown heights.\n\nThe wind carried the scent of adventure, and our hero's heart beat with anticipation. It was time to choose a path and begin the journey of a lifetime.`,
        sceneDescription: 'A hero standing at a crossroads during sunset, with three paths leading to a mysterious forest, a gleaming city, and a mountain peak',
        illustrationUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', // Beautiful sunset mountain landscape
        choices: [
            { text: 'Enter the mysterious forest', id: 'A' },
            { text: 'Head to the gleaming city', id: 'B' },
            { text: 'Climb the mountain path', id: 'C' }
        ]
    }
};

export function getDemoStory(theme) {
    const normalizedTheme = theme.toLowerCase().trim();

    // Direct keyword matching for better results
    if (normalizedTheme.includes('space') || normalizedTheme.includes('galaxy') || normalizedTheme.includes('nebula')) {
        return demoStories['space adventure'];
    }
    if (normalizedTheme.includes('forest') || normalizedTheme.includes('woods') || normalizedTheme.includes('tree')) {
        return demoStories['magical forest'];
    }
    if (normalizedTheme.includes('underwater') || normalizedTheme.includes('ocean') || normalizedTheme.includes('sea') || normalizedTheme.includes('coral')) {
        return demoStories['underwater'];
    }

    // Try to find a matching demo story (fallback)
    for (const [key, story] of Object.entries(demoStories)) {
        if (normalizedTheme.includes(key) || key.includes(normalizedTheme)) {
            return story;
        }
    }

    // Return default story if no match
    return demoStories.default;
}

export function getDemoContinuation(choice) {
    // Different illustrations based on choice
    const illustrations = {
        'A': 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80', // Magical forest
        'B': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80', // Underwater scene
        'C': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80'  // Mountain adventure
    };

    return {
        scene: `Based on your choice, the adventure continues in an exciting new direction! The path you chose leads to unexpected discoveries and new friends.\n\nAs you journey forward, you encounter challenges that test your courage and wisdom. But with determination and a kind heart, you overcome each obstacle.\n\nThe story unfolds beautifully, and you realize that every choice you make shapes your unique adventure. What will you do next?`,
        sceneDescription: 'An adventurous scene showing the hero making progress on their chosen path, with magical elements and friendly creatures',
        illustrationUrl: illustrations[choice.id] || illustrations['A'],
        choices: [
            { text: 'Continue the adventure', id: 'A' },
            { text: 'Make a new friend', id: 'B' },
            { text: 'Discover a hidden treasure', id: 'C' }
        ],
        isEnding: false
    };
}
