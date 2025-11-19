# Text-to-Speech-to-Text-to-Speech

A demonstration web application that creates a speech loop using the Web Speech API. The app converts text to speech, listens to that speech, recognizes it as text, and speaks it again - creating an infinite loop of speech-to-text-to-speech conversion.

## Features

- **Text-to-Speech**: Converts written text to spoken audio using Speech Synthesis API
- **Speech-to-Text**: Recognizes spoken audio and converts it to text using Speech Recognition API
- **Automatic Loop**: Creates a continuous cycle of speech conversion
- **German Language Support**: Configured for German (de-DE) language
- **Modern JavaScript**: Updated with ES6+ syntax and best practices
- **Error Handling**: Comprehensive error handling for browser compatibility and API failures
- **Feature Detection**: Automatically detects browser capabilities

## Browser Compatibility

### ✅ Fully Supported
- **Google Chrome** (recommended)
- **Microsoft Edge** (Chromium-based)
- **Safari** (macOS and iOS)

### ⚠️ Partially Supported
- Safari may have limited speech recognition capabilities

### ❌ Not Supported
- **Firefox** (does not support Speech Recognition API)
- **Internet Explorer** (does not support Web Speech API)

**Note**: This application requires a modern browser with Web Speech API support. An HTTPS connection is required for the Speech Recognition API to work.

## Requirements

- **Node.js** 14.0.0 or higher
- **Unix-based system** (Linux, macOS) for certificate generation
- **HTTPS** connection (required for Speech Recognition API)
- **Microphone** access for speech recognition
- **Speakers** or headphones for audio output

## Installation

1. Clone this repository
2. Open your terminal and `cd` into this directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Setup

### Generate SSL Certificate (Required)

The Web Speech API requires HTTPS. Generate a self-signed certificate:

```bash
npm run gen-crt
```

**Note**: This command only works on Unix systems (Linux, macOS). Windows users will need to generate certificates manually using OpenSSL or another tool.

During certificate generation, you'll be prompted for certificate details. You can press Enter to skip most fields, but you may want to fill in:
- Country Name
- Common Name (use `localhost` or `127.0.0.1`)

## Running the Server

Start the HTTPS server:

```bash
npm start
```

The server will run at: **https://127.0.0.1:8080**

### Browser Security Warning

Since the certificate is self-signed, your browser will show a security warning. This is expected:

- **Chrome**: Click "Advanced" → "Proceed to 127.0.0.1 (unsafe)"
- **Safari**: Click "Show Details" → "visit this website"
- **Edge**: Click "Advanced" → "Continue to 127.0.0.1 (unsafe)"

## Usage

1. Open your browser and navigate to `https://127.0.0.1:8080`
2. Allow microphone access when prompted
3. Enter German text in the input field (e.g., "Hallo, wie geht es dir?")
4. Click the **Start** button
5. The application will:
   - Speak your text out loud
   - Listen to the speech via your microphone
   - Convert the speech back to text
   - Display the result
   - Speak the recognized text again (creating a loop)

**Tip**: Adjust your speaker volume so the microphone can pick up the synthesized speech clearly.

## What's New (v2.0.0)

### Updated Dependencies
- Express.js: 4.11.1 → 4.21.2 (security updates)
- jQuery: 1.11.1 → 3.7.1 (modern, secure version)

### Code Improvements
- ✨ Modern ES6+ JavaScript syntax (const, let, arrow functions)
- 🔍 Proper feature detection for Speech APIs
- 🛡️ Comprehensive error handling
- 📝 JSDoc documentation
- 🧹 Code cleanup and better organization
- ⚠️ User-friendly error messages
- 🔒 Security improvements

### UI Enhancements
- Better HTML semantics (lang attribute, meta tags)
- Input placeholder text
- Browser compatibility warnings
- Fixed CSS syntax errors
- Responsive design improvements

## Technical Details

### APIs Used
- **Speech Synthesis API**: Text-to-speech conversion
- **Speech Recognition API**: Speech-to-text conversion (Chrome's implementation sends audio to Google servers)

### Language
The application is configured for German (`de-DE`). To change the language, edit the `lang` property in:
- `public/js/main.js` (lines 24 and 46)

Available languages include: `en-US`, `en-GB`, `fr-FR`, `es-ES`, `it-IT`, etc.

## Troubleshooting

### "Your browser does not support the Web Speech API"
- Use Chrome, Edge, or Safari
- Firefox does not support Speech Recognition

### "Microphone permission was denied"
- Grant microphone access in browser settings
- Reload the page and accept the permission prompt

### "No microphone was found"
- Connect a microphone
- Check system audio settings

### Recognition not working
- Ensure HTTPS is enabled (required for Speech Recognition)
- Speak clearly and ensure your microphone picks up the synthesized speech
- Adjust speaker volume so the microphone can hear it

### Certificate errors
- Accept the self-signed certificate warning in your browser
- Regenerate certificate if needed: `npm run gen-crt`

## License

MIT

## Author

Original: Jens Alexander Ewald
Updated: 2025
