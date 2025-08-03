import { Scenario } from '../types/mission';

export const scenarios: Scenario[] = [
  {
    id: 1,
    option1: {
      icon: '🚲',
      title: 'Used Cycle',
      description: 'Save ₹10K for a used cycle to get to class/co-working faster',
      cost: '₹10,000'
    },
    option2: {
      icon: '🧑‍💻',
      title: 'Software Tools',
      description: 'Save ₹10K for Figma + GitHub Copilot + ChatGPT Plus (3 months)',
      cost: '₹10,000'
    },
    correctAnswer: 2,
    explanation: 'Speeding up learning is more important than shaving off 15 minutes of commute. Software tools compound your productivity and skills.'
  },
  {
    id: 2,
    option1: {
      icon: '⚙️',
      title: 'Budget Laptop',
      description: 'A budget laptop for development work',
      cost: '₹40,000'
    },
    option2: {
      icon: '🪑',
      title: 'Chair + Monitor',
      description: 'A good chair + monitor combo for comfort',
      cost: '₹25,000'
    },
    correctAnswer: 1,
    explanation: 'Long-term ownership over temporary comfort. You can borrow gear, but not forever. A laptop is essential for your career.'
  },
  {
    id: 3,
    option1: {
      icon: '🚲',
      title: 'College Cycle',
      description: 'Used cycle for college commute',
      cost: '₹10,000'
    },
    option2: {
      icon: '🌐',
      title: 'Personal Website',
      description: 'Personal website + dev blog tools',
      cost: '₹10,000'
    },
    correctAnswer: 2,
    explanation: 'Your online presence will build compounding credibility. You can walk or find other rides, but your digital presence works 24/7.'
  },
  {
    id: 4,
    option1: {
      icon: '🌐',
      title: 'Cloud Credits',
      description: 'Cloud credits to deploy and test full-stack apps',
      cost: '₹6,000'
    },
    option2: {
      icon: '🧪',
      title: 'API Testing Tools',
      description: 'Postman Pro, Insomnia, etc. for API testing practice',
      cost: '₹6,000'
    },
    correctAnswer: 1,
    explanation: 'Real-world deployment > isolated practice. Cloud credits show production-readiness and give you hands-on experience.'
  },
  {
    id: 5,
    option1: {
      icon: '🎮',
      title: 'PlayStation 5',
      description: 'Save for PlayStation 5 for entertainment',
      cost: '₹50,000'
    },
    option2: {
      icon: '📖',
      title: 'Education',
      description: 'Save for a certified online course or exam prep',
      cost: '₹50,000'
    },
    correctAnswer: 2,
    explanation: 'Entertainment is temporary. Skill-building yields career-long returns and opens doors to better opportunities.'
  }
];