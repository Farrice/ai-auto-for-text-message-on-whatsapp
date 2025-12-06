const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const responses = require('./responses');

// Create WhatsApp client with local authentication (saves session)
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

// Generate QR code for WhatsApp Web authentication
client.on('qr', (qr) => {
    console.log('\n📱 Scan this QR code with WhatsApp to log in:\n');
    qrcode.generate(qr, { small: true });
});

// Ready event
client.on('ready', () => {
    console.log('\n✅ WhatsApp Auto-Responder is ready!');
    console.log('📨 Listening for incoming messages...\n');
});

// Authentication successful
client.on('authenticated', () => {
    console.log('🔐 Authentication successful!');
});

// Authentication failure
client.on('auth_failure', (msg) => {
    console.error('❌ Authentication failed:', msg);
});

// Disconnected
client.on('disconnected', (reason) => {
    console.log('🔌 Client disconnected:', reason);
});

// Handle incoming messages
client.on('message', async (message) => {
    // Skip messages from groups (optional - remove this to respond in groups too)
    const chat = await message.getChat();
    if (chat.isGroup) {
        console.log(`📢 [Group: ${chat.name}] ${message.from}: ${message.body}`);
        return; // Skip group messages
    }

    console.log(`📩 [${message.from}]: ${message.body}`);

    // Get auto-response based on message content
    const response = getAutoResponse(message.body);

    if (response) {
        // Add a small delay to seem more natural
        await delay(1000 + Math.random() * 2000);

        await message.reply(response);
        console.log(`📤 [Auto-reply sent]: ${response}`);
    }
});

/**
 * Get auto-response based on incoming message
 * @param {string} messageText - The incoming message text
 * @returns {string|null} - The response or null if no match
 */
function getAutoResponse(messageText) {
    const text = messageText.toLowerCase().trim();

    // Check for exact matches first
    if (responses.exactMatches[text]) {
        return responses.exactMatches[text];
    }

    // Check for keyword matches
    for (const [keywords, response] of Object.entries(responses.keywordMatches)) {
        const keywordList = keywords.split(',').map(k => k.trim().toLowerCase());
        if (keywordList.some(keyword => text.includes(keyword))) {
            return response;
        }
    }

    // Check for pattern matches (regex)
    for (const [pattern, response] of Object.entries(responses.patternMatches)) {
        const regex = new RegExp(pattern, 'i');
        if (regex.test(text)) {
            return response;
        }
    }

    // Default response (set to null to not respond to unmatched messages)
    return responses.defaultResponse;
}

/**
 * Delay helper function
 * @param {number} ms - Milliseconds to wait
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Start the client
console.log('🚀 Starting WhatsApp Auto-Responder...');
console.log('⏳ Initializing... (this may take a moment)\n');
client.initialize();
