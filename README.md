# WhatsApp Auto-Responder

An automated message responder for WhatsApp that replies to incoming messages based on configurable rules.

## Features

- Automatic replies to incoming WhatsApp messages
- Customizable responses based on:
  - Exact message matches
  - Keyword detection
  - Regex pattern matching
- Session persistence (no need to scan QR code every time)
- Optional group message handling
- Natural response delays

## Prerequisites

- Node.js 16 or higher
- npm or yarn
- A WhatsApp account

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd whatsapp-auto-responder
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

4. Scan the QR code with WhatsApp:
   - Open WhatsApp on your phone
   - Go to Settings > Linked Devices
   - Tap "Link a Device"
   - Scan the QR code displayed in the terminal

## Configuration

Edit `src/responses.js` to customize auto-responses:

### Exact Matches
Responds when a message exactly matches the specified text:
```javascript
exactMatches: {
    'hi': 'Hello! Thanks for your message.',
    'hello': 'Hi there! How can I help?'
}
```

### Keyword Matches
Responds when a message contains any of the specified keywords:
```javascript
keywordMatches: {
    'help, support': 'I\'d be happy to assist you!',
    'urgent, emergency': 'I see this is urgent. I\'ll respond ASAP!'
}
```

### Pattern Matches
Responds when a message matches a regex pattern:
```javascript
patternMatches: {
    '^how are you': 'I\'m doing great, thanks!',
    '\\?$': 'Good question! Let me get back to you.'
}
```

### Default Response
Set a fallback response for unmatched messages (or `null` to ignore):
```javascript
defaultResponse: 'Thanks for your message! I\'ll respond soon.'
```

## Responding to Group Messages

By default, the bot only responds to direct messages. To enable group responses, edit `src/index.js` and remove or comment out the group check:

```javascript
// Remove these lines to respond in groups:
if (chat.isGroup) {
    return;
}
```

## Development

Run with auto-reload on file changes:
```bash
npm run dev
```

## Project Structure

```
├── src/
│   ├── index.js      # Main application entry point
│   └── responses.js  # Auto-response configuration
├── package.json
└── README.md
```

## Troubleshooting

### QR Code not scanning
- Make sure your phone has internet access
- Try regenerating the QR code by restarting the app

### Session expired
- Delete the `.wwebjs_auth` folder and re-authenticate

### Puppeteer issues on Linux
If you encounter Chromium issues, install these dependencies:
```bash
sudo apt-get install -y libgbm-dev gconf-service libasound2 libatk1.0-0 libc6 libcairo2 libcups2 libdbus-1-3 libexpat1 libfontconfig1 libgcc1 libgconf-2-4 libgdk-pixbuf2.0-0 libglib2.0-0 libgtk-3-0 libnspr4 libpango-1.0-0 libpangocairo-1.0-0 libstdc++6 libx11-6 libx11-xcb1 libxcb1 libxcomposite1 libxcursor1 libxdamage1 libxext6 libxfixes3 libxi6 libxrandr2 libxrender1 libxss1 libxtst6 ca-certificates fonts-liberation libappindicator1 libnss3 lsb-release xdg-utils wget
```

## Disclaimer

This project uses an unofficial WhatsApp Web API. Use responsibly and in accordance with WhatsApp's Terms of Service. Automated messaging may result in account restrictions if misused.

## License

MIT
