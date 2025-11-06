# 🎁 EasyAsk - Survey Platform with Creative Internet Gifts

A fun and engaging survey platform that rewards users with random, creative internet gifts for completing surveys! Built with Node.js, Express, and vanilla JavaScript.

## ✨ Features

- **Create Surveys**: Easy-to-use interface for creating custom surveys with multiple question types
- **Take Surveys**: Clean, user-friendly survey-taking experience
- **Creative Gift System**: 8 unique gift categories with dozens of variations:
  - 🎭 **Memes**: Classic internet memes with funny captions
  - 🏆 **Badges**: Collectible badges with rarity levels (Rare, Epic, Legendary)
  - 📜 **Certificates**: Humorous certificates of achievement
  - 💬 **Compliments**: Unique and creative compliments
  - 🐉 **Virtual Pets**: Adorable virtual companions
  - 🌟 **Retro Graphics**: Nostalgic 90s internet aesthetics
  - 📚 **Wisdom**: Ancient internet proverbs and sayings
  - 🎮 **Achievements**: Gamified achievements with points and bonuses

- **Beautiful UI**: Modern gradient design with smooth animations
- **Gift Reveal Animation**: Exciting gift box animation with reveal mechanics
- **Responsive Design**: Works great on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the repository:
```bash
cd /home/user/EasyAsk
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 📖 How to Use

### Creating a Survey

1. Click "Create Survey" from the main menu
2. Enter a title and description
3. Add questions using the "+ Add Question" button
4. Choose question types:
   - **Text Answer**: Short text input
   - **Long Text**: Textarea for longer responses
   - **Multiple Choice (Single)**: Radio buttons
   - **Multiple Choice (Multiple)**: Checkboxes
5. For multiple choice questions, add comma-separated options
6. Click "Create Survey" to publish

### Taking a Survey

1. Click "Take a Survey" from the main menu
2. Select a survey from the list
3. Answer all required questions
4. Click "Submit & Get Your Gift!"
5. Click the gift box to reveal your random internet gift!
6. Enjoy your creative reward! 🎉

## 🎨 Gift Categories Explained

### Memes (🎭)
Receive classic internet memes like Doge, Success Kid, and more with humorous captions.

### Badges (🏆)
Collect badges with different rarity levels:
- **Rare**: Blue gradient badges
- **Epic**: Purple gradient badges
- **Legendary**: Gold gradient badges

### Certificates (📜)
Earn humorous certificates like "PhD in Survey-ology" or "Nobel Prize in Opinions"

### Compliments (💬)
Get unique, creative compliments to brighten your day

### Virtual Pets (🐉)
Adopt adorable virtual pets like Data Dragon, Survey Snake, or Opinion Octopus

### Retro Graphics (🌟)
Experience nostalgic 90s internet aesthetics with under construction signs, visitor counters, and more

### Wisdom (📚)
Receive ancient internet wisdom and proverbs

### Achievements (🎮)
Unlock gamified achievements with points and bonuses

## 🏗️ Project Structure

```
EasyAsk/
├── server.js           # Express server and API endpoints
├── package.json        # Dependencies and scripts
├── data/              # JSON file storage
│   ├── surveys.json   # Survey definitions
│   └── responses.json # Survey responses
└── public/            # Frontend files
    ├── index.html     # Main HTML structure
    ├── styles.css     # Styling and animations
    └── app.js         # Frontend JavaScript logic
```

## 🔌 API Endpoints

- `GET /api/surveys` - Get all surveys
- `GET /api/surveys/:id` - Get a specific survey
- `POST /api/surveys` - Create a new survey
- `POST /api/surveys/:id/respond` - Submit survey response and receive gift

## 🎯 Technology Stack

- **Backend**: Node.js, Express
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: JSON file-based (easily upgradable to MongoDB, PostgreSQL, etc.)
- **Styling**: Custom CSS with gradients and animations
- **No build tools required**: Ready to run out of the box

## 🎨 Customization

### Adding New Gifts

Edit the `GIFTS` object in `server.js` to add new gifts to any category:

```javascript
[GIFT_CATEGORIES.YOUR_CATEGORY]: [
  { title: 'Gift Name', ... },
  // Add more gifts
]
```

### Styling

Customize colors and themes by editing CSS variables in `public/styles.css`:

```css
:root {
    --primary: #6366f1;
    --secondary: #ec4899;
    /* Add more custom colors */
}
```

## 🌟 Future Enhancements

- User authentication and profiles
- Survey analytics and visualization
- Gift collection gallery
- Social sharing of gifts
- Database integration (MongoDB, PostgreSQL)
- Admin dashboard
- Email notifications
- Survey templates
- More gift categories

## 📝 License

MIT License - feel free to use and modify!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new gift types
- Improve animations
- Enhance the UI/UX
- Add new features

## 🎉 Have Fun!

EasyAsk makes surveys engaging and fun. Every response is rewarded with a creative internet gift. Start creating surveys and collecting gifts today!

---

Made with 💖 and creativity
