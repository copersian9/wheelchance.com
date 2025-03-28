import type { WheelTypes } from './types';

export const wheelTypes: WheelTypes = {
  prize: {
    id: 'prize',
    title: 'Premium Prize Wheel',
    description: 'Create exciting prize wheels for events, raffles, and giveaways',
    labels: [
      'Grand Prize 🏆',
      'Second Prize 🥈',
      'Third Prize 🥉',
      'Free Spin ⭐',
      'Mystery Prize 🎁',
      'Better Luck Next Time 🎲',
      'Small Prize 🎨',
      'Bonus Spin 🌟'
    ],
    settings: {
      soundEnabled: true,
      spinDuration: 6000,
      theme: 'premium',
      customSoundUrl: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3'
    },
  },
  team: {
    id: 'team',
    title: 'Smart Team Builder',
    description: 'Create balanced teams with smart distribution',
    labels: [
      'Team Phoenix 🔥',
      'Team Dragon 🐉',
      'Team Titans ⚡',
      'Team Warriors ⚔️'
    ],
    settings: {
      runMode: 'sequential',
      weightedProbability: {
        'Team Phoenix 🔥': 1,
        'Team Dragon 🐉': 1,
        'Team Titans ⚡': 1,
        'Team Warriors ⚔️': 1
      }
    },
  },
  names: {
    id: 'names',
    title: 'Smart Name Selector',
    description: 'Fair and random name selection with tracking',
    labels: [
      'Emma 👩',
      'Liam 👨',
      'Olivia 👩',
      'Noah 👨',
      'Ava 👩',
      'Lucas 👨',
      'Sophia 👩',
      'Mason 👨'
    ],
    settings: {
      spinDuration: 5000,
      allowComments: true,
      tags: ['classroom', 'fair-selection']
    }
  },
  decision: {
    id: 'decision',
    title: 'Smart Decision Assistant',
    description: 'Make better decisions with weighted options',
    labels: [
      'Go for it! ✨',
      'Think twice 🤔',
      'Absolutely! ✅',
      'Maybe later ⏳',
      'Ask a friend 👥',
      'Not now ❌',
      'Yes! 💫',
      'No 🚫'
    ],
    settings: {
      spinDuration: 4000,
      weightedProbability: {
        'Go for it! ✨': 1.2,
        'Think twice 🤔': 1.1,
        'Absolutely! ✅': 1.2,
        'Maybe later ⏳': 0.8,
        'Ask a friend 👥': 1.0,
        'Not now ❌': 0.7,
        'Yes! 💫': 1.2,
        'No 🚫': 0.8
      }
    }
  },
  fortune: {
    id: 'fortune',
    title: 'Mystical Fortune Wheel',
    description: 'Get mystical answers to your questions',
    labels: [
      'It is certain ⭐',
      'Most likely 🌟',
      'Outlook good 🌈',
      'Yes ✨',
      'Ask again 🔮',
      'Cannot predict 🌙',
      'Don\'t count on it 🌑',
      'Very doubtful ☁️'
    ],
    settings: {
      spinDuration: 7000,
      theme: 'mystical',
      customSoundUrl: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3'
    }
  },
  lucky: {
    id: 'lucky',
    title: 'Super Lucky Wheel',
    description: 'Test your luck with enhanced winning chances',
    labels: [
      'Jackpot! 🎰',
      'Big Win 🎉',
      'Winner! 🏆',
      'Good Luck 🍀',
      'Try Again 🎲',
      'Almost! ⭐',
      'So Close! 🎯',
      'Next Time! 🔄'
    ],
    settings: {
      soundEnabled: true,
      spinDuration: 5500,
      theme: 'lucky',
      weightedProbability: {
        'Jackpot! 🎰': 0.5,
        'Big Win 🎉': 0.7,
        'Winner! 🏆': 0.8,
        'Good Luck 🍀': 1.2,
        'Try Again 🎲': 1.3,
        'Almost! ⭐': 1.2,
        'So Close! 🎯': 1.2,
        'Next Time! 🔄': 1.1
      }
    },
  },
  raffle: {
    id: 'raffle',
    title: 'Digital Raffle Wheel',
    description: 'Run exciting digital raffles and giveaways',
    labels: [
      'Grand Prize 💎',
      'Premium Prize 🎁',
      'Special Gift 🎨',
      'Mystery Box 📦',
      'Bonus Prize 🎉',
      'Lucky Draw 🎲',
      'Surprise Gift 🎪',
      'Instant Win ⚡'
    ],
    settings: {
      soundEnabled: true,
      spinDuration: 8000,
      theme: 'raffle',
      customSoundUrl: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
      allowComments: true,
      tags: ['raffle', 'giveaway']
    }
  },
  challenge: {
    id: 'challenge',
    title: 'Challenge Wheel',
    description: 'Random challenges and dares for parties',
    labels: [
      'Dance Move 💃',
      'Tell a Joke 😄',
      'Sing a Song 🎤',
      'Truth Time 🗣️',
      'Act it Out 🎭',
      'Show a Trick 🎪',
      'Make a Sound 🔊',
      'Strike a Pose 🌟'
    ],
    settings: {
      soundEnabled: true,
      spinDuration: 4000,
      theme: 'party',
      allowComments: true,
      tags: ['party', 'fun']
    }
  }
};