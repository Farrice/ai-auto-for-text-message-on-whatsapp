/**
 * Auto-response configuration
 * Customize your automatic replies here
 */

module.exports = {
    /**
     * Exact match responses
     * These trigger when the message exactly matches the key (case-insensitive)
     */
    exactMatches: {
        'hi': 'Hello! Thanks for your message. I\'m currently away but will get back to you soon.',
        'hello': 'Hi there! I\'m not available right now, but I\'ll respond as soon as I can.',
        'hey': 'Hey! Thanks for reaching out. I\'ll get back to you shortly.',
        'good morning': 'Good morning! I\'m currently unavailable but will respond soon.',
        'good afternoon': 'Good afternoon! I\'m away at the moment but will reply shortly.',
        'good evening': 'Good evening! I\'ll get back to you as soon as possible.',
        'good night': 'Good night! I\'ll respond to your message tomorrow.',
        'thanks': 'You\'re welcome! Let me know if you need anything else.',
        'thank you': 'You\'re welcome! Happy to help.',
        'bye': 'Goodbye! Have a great day!',
        'ok': 'Got it! Thanks for letting me know.',
        'okay': 'Understood! I\'ll get back to you soon.'
    },

    /**
     * Keyword match responses
     * These trigger when the message contains any of the keywords (comma-separated)
     */
    keywordMatches: {
        'help, support, assist': 'I\'d be happy to help! I\'m currently away but will assist you as soon as I return.',
        'urgent, emergency, asap': '⚠️ I see this is urgent. I\'ll try to respond as quickly as possible!',
        'call, phone, ring': 'I\'m unable to take calls right now. Please leave a message and I\'ll get back to you.',
        'meeting, schedule, appointment': 'Regarding scheduling, I\'ll check my calendar and get back to you soon.',
        'price, cost, quote, pricing': 'For pricing information, I\'ll send you the details when I\'m available.',
        'where, location, address': 'I\'ll share the location details with you shortly.',
        'when, time, hours': 'I\'ll confirm the timing with you as soon as I can.'
    },

    /**
     * Pattern match responses (using regex patterns)
     * These trigger when the message matches the regex pattern
     */
    patternMatches: {
        '^how are you': 'I\'m doing well, thank you for asking! How can I help you?',
        'what.*(time|hour)': 'I\'ll get back to you with that information shortly.',
        '\\?$': 'Good question! I\'ll get back to you with an answer soon.'
    },

    /**
     * Default response
     * This is sent when no other matches are found
     * Set to null to not respond to unmatched messages
     */
    defaultResponse: '👋 Thanks for your message! I\'m currently unavailable but will respond as soon as possible.'

    /**
     * TIP: Set defaultResponse to null if you only want to respond
     * to specific keywords/messages:
     * defaultResponse: null
     */
};
