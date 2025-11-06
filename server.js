const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Data storage paths
const DATA_DIR = path.join(__dirname, 'data');
const SURVEYS_FILE = path.join(DATA_DIR, 'surveys.json');
const RESPONSES_FILE = path.join(DATA_DIR, 'responses.json');

// Initialize data files
async function initializeData() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });

    try {
      await fs.access(SURVEYS_FILE);
    } catch {
      await fs.writeFile(SURVEYS_FILE, JSON.stringify([]));
    }

    try {
      await fs.access(RESPONSES_FILE);
    } catch {
      await fs.writeFile(RESPONSES_FILE, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error initializing data:', error);
  }
}

// Creative Internet Gifts System
const GIFT_CATEGORIES = {
  MEME: 'meme',
  BADGE: 'badge',
  CERTIFICATE: 'certificate',
  COMPLIMENT: 'compliment',
  VIRTUAL_PET: 'virtual_pet',
  RETRO_GRAPHIC: 'retro_graphic',
  WISDOM: 'wisdom',
  ACHIEVEMENT: 'achievement'
};

const GIFTS = {
  [GIFT_CATEGORIES.MEME]: [
    { title: 'Doge Coin', image: '🐕', description: 'Much survey. Very complete. Wow.' },
    { title: 'Success Kid', image: '👶✊', description: 'Finished survey / Got awesome gift' },
    { title: 'This is Fine', image: '🔥🐶☕', description: 'You survived another survey. Everything is fine.' },
    { title: 'Drake Approval', image: '🙅🏾‍♂️\n👉🏾😏', description: 'Ignoring surveys ❌\nCompleting this survey ✅' },
    { title: 'Expanding Brain', image: '🧠✨', description: 'Your brain expanded by completing this survey' }
  ],
  [GIFT_CATEGORIES.BADGE]: [
    { title: 'Survey Ninja', icon: '🥷', rarity: 'Epic', description: 'Silent but deadly at surveys' },
    { title: 'Opinion Master', icon: '👑', rarity: 'Legendary', description: 'Your opinions matter (and so do you!)' },
    { title: 'Data Contributor', icon: '📊', rarity: 'Rare', description: 'Contributing to the greater good, one survey at a time' },
    { title: 'Honest Responder', icon: '💎', rarity: 'Epic', description: 'Truth is your superpower' },
    { title: 'Speed Demon', icon: '⚡', rarity: 'Rare', description: 'Lightning fast responses' }
  ],
  [GIFT_CATEGORIES.CERTIFICATE]: [
    {
      title: 'Certificate of Awesome',
      text: 'This certifies that YOU are officially AWESOME at surveys',
      seal: '🏆',
      footer: 'Valid forever on the Internet'
    },
    {
      title: 'PhD in Survey-ology',
      text: 'Doctorate degree awarded for exceptional survey completion skills',
      seal: '🎓',
      footer: 'Accredited by the Internet University'
    },
    {
      title: 'Nobel Prize in Opinions',
      text: 'For outstanding contribution to the field of having opinions',
      seal: '🥇',
      footer: 'Stockholm sends its regards'
    }
  ],
  [GIFT_CATEGORIES.COMPLIMENT]: [
    'You have the energy of a thousand golden retrievers',
    'Your survey answers sparkle like glitter in sunlight',
    'You\'re doing amazing, sweetie 💁‍♀️',
    'Your vibe? Immaculate. Your survey responses? *Chef\'s kiss*',
    'If completing surveys was an Olympic sport, you\'d get gold',
    'You\'re the reason the internet is a better place',
    'Your dedication to this survey has been noted by the cosmos',
    'Legend has it that you were born clicking radio buttons'
  ],
  [GIFT_CATEGORIES.VIRTUAL_PET]: [
    { name: 'Survey Snake', emoji: '🐍', personality: 'Slithers through questions smoothly' },
    { name: 'Data Dragon', emoji: '🐉', personality: 'Hoards all your responses protectively' },
    { name: 'Opinion Octopus', emoji: '🐙', personality: 'Has 8 opinions at once' },
    { name: 'Feedback Frog', emoji: '🐸', personality: 'Croaks words of wisdom' },
    { name: 'Response Raccoon', emoji: '🦝', personality: 'Collects survey answers like treasures' },
    { name: 'Checkbox Chinchilla', emoji: '🐭', personality: 'Checks all the boxes' }
  ],
  [GIFT_CATEGORIES.RETRO_GRAPHIC]: [
    { type: 'Under Construction', graphic: '🚧👷‍♂️🚧', tagline: 'Your Survey Journey: 100% Complete!' },
    { type: 'Visitor Counter', graphic: '📊 000042', tagline: 'You are visitor #42 to complete this survey' },
    { type: 'Flame Banner', graphic: '🔥🔥🔥 HOT SURVEY 🔥🔥🔥', tagline: 'This survey is LIT' },
    { type: 'Dancing Baby', graphic: '💃👶🕺', tagline: 'Cha-cha real smooth (through surveys)' },
    { type: 'Spinning @ Symbol', graphic: '🌀 @  🌀', tagline: 'You\'ve got mail! (It\'s gratitude)' }
  ],
  [GIFT_CATEGORIES.WISDOM]: [
    'A survey completed is worth two in the inbox - Ancient Internet Proverb',
    'The journey of a thousand surveys begins with a single click',
    'Survey wisdom: Always pick "strongly agree" with your awesome self',
    'In the digital realm, survey completers are the true heroes',
    'Fortune cookie says: Your feedback will bring great insights',
    'Life is like a survey - multiple choice, yet full of possibilities'
  ],
  [GIFT_CATEGORIES.ACHIEVEMENT]: [
    {
      title: '🎮 Achievement Unlocked: Survey Warrior',
      points: 100,
      description: 'Completed a survey without getting distracted',
      bonus: '+50 XP to Attention Span'
    },
    {
      title: '🎮 Achievement Unlocked: Opinion Leader',
      points: 250,
      description: 'Shared valuable insights with the world',
      bonus: '+100 Influence Points'
    },
    {
      title: '🎮 Achievement Unlocked: Question Crusher',
      points: 150,
      description: 'Demolished all questions in record time',
      bonus: 'Unlocked: Speed Mode'
    },
    {
      title: '🎮 Achievement Unlocked: Feedback Legend',
      points: 500,
      description: 'Your feedback echoes through eternity',
      bonus: 'Permanent Legend Status'
    }
  ]
};

// Get random gift
function getRandomGift() {
  const categories = Object.keys(GIFTS);
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  const giftsInCategory = GIFTS[randomCategory];
  const randomGift = giftsInCategory[Math.floor(Math.random() * giftsInCategory.length)];

  return {
    category: randomCategory,
    gift: randomGift,
    id: uuidv4()
  };
}

// API Routes

// Get all surveys
app.get('/api/surveys', async (req, res) => {
  try {
    const data = await fs.readFile(SURVEYS_FILE, 'utf8');
    const surveys = JSON.parse(data);
    res.json(surveys);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch surveys' });
  }
});

// Get single survey
app.get('/api/surveys/:id', async (req, res) => {
  try {
    const data = await fs.readFile(SURVEYS_FILE, 'utf8');
    const surveys = JSON.parse(data);
    const survey = surveys.find(s => s.id === req.params.id);

    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }

    res.json(survey);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch survey' });
  }
});

// Create survey
app.post('/api/surveys', async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    const data = await fs.readFile(SURVEYS_FILE, 'utf8');
    const surveys = JSON.parse(data);

    const newSurvey = {
      id: uuidv4(),
      title,
      description,
      questions,
      createdAt: new Date().toISOString(),
      responseCount: 0
    };

    surveys.push(newSurvey);
    await fs.writeFile(SURVEYS_FILE, JSON.stringify(surveys, null, 2));

    res.status(201).json(newSurvey);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create survey' });
  }
});

// Submit survey response and get gift
app.post('/api/surveys/:id/respond', async (req, res) => {
  try {
    const { responses } = req.body;
    const surveyId = req.params.id;

    // Save response
    const responsesData = await fs.readFile(RESPONSES_FILE, 'utf8');
    const allResponses = JSON.parse(responsesData);

    const newResponse = {
      id: uuidv4(),
      surveyId,
      responses,
      submittedAt: new Date().toISOString()
    };

    allResponses.push(newResponse);
    await fs.writeFile(RESPONSES_FILE, JSON.stringify(allResponses, null, 2));

    // Update survey response count
    const surveysData = await fs.readFile(SURVEYS_FILE, 'utf8');
    const surveys = JSON.parse(surveysData);
    const surveyIndex = surveys.findIndex(s => s.id === surveyId);

    if (surveyIndex !== -1) {
      surveys[surveyIndex].responseCount = (surveys[surveyIndex].responseCount || 0) + 1;
      await fs.writeFile(SURVEYS_FILE, JSON.stringify(surveys, null, 2));
    }

    // Generate and return random gift
    const gift = getRandomGift();

    res.json({
      message: 'Survey response submitted successfully!',
      gift
    });
  } catch (error) {
    console.error('Error submitting response:', error);
    res.status(500).json({ error: 'Failed to submit response' });
  }
});

// Initialize and start server
initializeData().then(() => {
  app.listen(PORT, () => {
    console.log(`🎁 EasyAsk Survey Platform running on http://localhost:${PORT}`);
    console.log(`📊 Ready to collect surveys and distribute internet gifts!`);
  });
});
