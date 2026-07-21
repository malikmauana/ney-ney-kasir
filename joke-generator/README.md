# 😄 Random Joke Generator

A beautiful and interactive web application that fetches random jokes from an external API. Built with vanilla JavaScript, HTML, and CSS with a modern gradient design.

## ✨ Features

### Core Features
- ✅ **Random Joke Generation** - Fetch jokes from external API
- ✅ **Category Selection** - Choose from multiple joke categories:
  - Random (All categories)
  - Programming
  - Knock Knock
  - General
- ✅ **Copy to Clipboard** - Easily copy jokes
- ✅ **Share Jokes** - Built-in share functionality
- ✅ **Joke History** - Keep track of recent jokes viewed
- ✅ **Favorites** - Mark favorite jokes
- ✅ **Statistics** - Track total jokes and favorites
- ✅ **Toast Notifications** - User-friendly feedback

### Design Features
- 🎨 Modern gradient UI (Purple/Blue theme)
- 📱 Fully responsive design (Desktop, Tablet, Mobile)
- ✨ Smooth animations and transitions
- 🔄 Loading spinner feedback
- 💫 Bounce animation on header icon

## 🚀 How to Use

### Basic Usage
1. Open `index.html` in your web browser
2. Click **"Get a Joke"** to fetch a random joke
3. Use the controls to:
   - Copy the joke text
   - Share the joke
   - Change joke category

### Features Walkthrough

#### 1. Get Jokes
- Click the "Get a Joke" button to fetch a new joke
- Loading spinner shows while fetching
- Jokes are automatically added to history

#### 2. Select Category
- Use the category dropdown to choose joke type
- Categories:
  - **Random**: Mix of all joke types
  - **Programming**: Tech and coding jokes
  - **Knock Knock**: Classic knock-knock jokes
  - **General**: General humor

#### 3. Copy Joke
- Click "Copy" button to copy joke to clipboard
- Toast notification confirms the action
- Works on all modern browsers

#### 4. Share Joke
- Click "Share" button to share joke
- Uses native share on mobile (if available)
- Falls back to clipboard copy on desktop

#### 5. View History
- Recent 5 jokes shown in history section
- Each history item shows:
  - Category
  - Joke text (truncated)
  - Time loaded
  - Favorite button
  - Copy button

#### 6. Manage Favorites
- Click heart icon on history items to favorite
- Favorites are saved in local storage
- Favorite count displayed in stats

## 🔧 Technical Details

### API Used
- **JokeAPI** (v2.jokeapi.dev)
- Provides free, no-authentication-required jokes
- Multiple categories available
- Returns jokes in JSON format

### API Endpoints
```
Random Jokes:      https://v2.jokeapi.dev/joke/Any
Programming:       https://v2.jokeapi.dev/joke/Programming
Knock-Knock:       https://v2.jokeapi.dev/joke/Knock-Knock
General:           https://v2.jokeapi.dev/joke/General
```

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (ES6+)** - Fetch API, DOM manipulation
- **LocalStorage API** - Persistent data storage
- **Font Awesome 6** - Icons

### Data Storage
All data is stored locally in browser:
- `jokeHistory` - Array of fetched jokes
- `favorites` - Favorite jokes tracking

**Note**: Data persists only in current browser/device. Clearing browser cache will reset data.

## 📁 File Structure

```
joke-generator/
├── index.html      # Main HTML file
├── style.css       # Styling and responsive design
├── app.js          # Application logic and API integration
└── README.md       # Documentation
```

## 🌐 Browser Support

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 600px+
- **Tablet**: 400px - 600px
- **Mobile**: Below 400px

## 🎨 Color Scheme

- **Primary Purple**: #667eea
- **Secondary Purple**: #764ba2
- **Background**: Linear gradient (purple to violet)
- **Text**: #333 (dark)
- **Accents**: White with shadow effects

## 💡 Future Enhancements

- [ ] Dark mode toggle
- [ ] Export jokes as PDF
- [ ] Search functionality
- [ ] Filter by joke length
- [ ] Translation support
- [ ] Offline mode with PWA
- [ ] Analytics tracking
- [ ] User authentication for cloud sync

## 🤝 Contributing

Feel free to fork and improve this project!

## 📄 License

Free to use for personal and commercial projects.

## 🙏 Credits

- **API**: JokeAPI by Sv443
- **Icons**: Font Awesome
- **Fonts**: Segoe UI, system fonts

---

Made with ❤️ for joke lovers everywhere! 😄