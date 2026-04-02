# 🤖 AI Chat Pro

An intelligent chat application frontend that connects to an AI backend via webhook. Built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Core Features:**
- 💬 Real-time chat interface with markdown support
- 💭 Chat history with persistent local storage
- 🧠 AI-powered responses from webhook backend
- ✍️ Copy bot responses with one click
- ⌨️ Keyboard shortcuts (Enter to send)
- 📱 Fully responsive mobile design
- 🎨 Modern purple gradient UI
- 🔄 Animated typing indicator
- 🗑️ Delete individual chats
- 📋 Markdown rendering for bot responses

## Project Structure

```
AI-agent-frontend/
├── index.html       # Main HTML file with structure and logo
├── style.css        # Modern CSS with responsive design
├── script.js        # Chat logic and API integration
├── .gitignore       # Git ignore configuration
└── README.md        # This file
```

## How to Use

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd AI-agent-frontend
   ```

2. **Open in browser:**
   - Simply open `index.html` in your web browser
   - Or use a local server: `python -m http.server 8000`

3. **Start chatting:**
   - Type your message in the input field
   - Press Enter or click Send
   - Your chat history is automatically saved

## Configuration

The webhook URL is configured in `script.js`:
```javascript
const WEBHOOK_URL = "https://rohittests1.app.n8n.cloud/webhook/ai-agent";
```

You can modify this to point to your own AI backend.

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox
- **Vanilla JavaScript** - No frameworks
- **Marked.js** - Markdown parsing
- **LocalStorage API** - Chat persistence
- **Fetch API** - HTTP requests

## Features Explained

### Chat History
- Each conversation is saved with a timestamp
- Switch between past conversations in the sidebar
- Delete conversations you no longer need
- All data stored locally in browser

### Markdown Support
- Bot responses support:
  - Code blocks with syntax highlighting
  - Lists (ordered and unordered)
  - Headings and bold text
  - Links and blockquotes
  - Inline code formatting

### Responsive Design
- Desktop layout with sidebar
- Mobile-optimized interface
- Touch-friendly buttons
- Smooth animations and transitions

## License

Open source - feel free to use and modify!

## Support

For issues or questions, please open an issue on GitHub.
