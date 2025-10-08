# Telegram Userbot with OpenRouter AI

A Telegram userbot that uses OpenRouter API to provide AI-powered responses to messages.

## Features

- Responds to private messages automatically
- Works in groups with `/ai` command
- Responds when you reply to its messages in groups
- Powered by OpenRouter (supports multiple AI models)

## Prerequisites

1. **Telegram API credentials**: Get them from https://my.telegram.org/apps
   - API ID
   - API Hash

2. **OpenRouter API Key**: Get it from https://openrouter.ai/keys

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create `.env` File

Create a `.env` file in the project root with the following content:

```env
# Telegram API credentials (from https://my.telegram.org/apps)
API_ID=your_api_id_here
API_HASH=your_api_hash_here

# OpenRouter API key (from https://openrouter.ai/keys)
OPENROUTER_API_KEY=your_openrouter_key_here

# Session string (leave empty for first run, then paste the session string here)
SESSION_STRING=
```

### 3. Run the Bot

```bash
npm run dev
```

### 4. First Login

When you run the bot for the first time, it will ask for:
1. Your Telegram phone number (with country code, e.g., +1234567890)
2. The verification code sent to your Telegram
3. Your 2FA password (if enabled)

After successful login, the bot will display a **session string** in the console. Copy this string and paste it into the `SESSION_STRING` variable in your `.env` file to avoid logging in every time.

## Usage

### Private Messages
Send any message to your userbot account in a private chat, and it will respond with AI-generated content.

```
You: Hello, how are you?
Bot: [AI response]
```

### Group Messages

**Option 1: Use the `/ai` command**
```
/ai Tell me a joke about programming
```

**Option 2: Reply to the bot's messages**
Reply to any message the bot sent, and it will respond to your reply.

## Configuration

### Changing the AI Model

Edit `src/index.ts` line 26 to change the model:

```typescript
model: 'openai/gpt-3.5-turbo',  // Default
```

Popular alternatives:
- `anthropic/claude-3-opus`
- `anthropic/claude-3-sonnet`
- `meta-llama/llama-3-70b-instruct`
- `google/gemini-pro`
- `openai/gpt-4`

See all available models at https://openrouter.ai/models

## Scripts

- `npm run dev` - Run the bot in development mode
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled JavaScript

## Troubleshooting

### "Cannot find module" errors
Make sure all dependencies are installed:
```bash
npm install
```

### Login issues
- Ensure your API_ID and API_HASH are correct
- Check that your phone number includes the country code
- If using SESSION_STRING, make sure it's valid and not expired

### Bot not responding
- Check that the OPENROUTER_API_KEY is valid
- Verify the bot is running in the terminal
- Check console logs for errors

## Security Notes

- Keep your `.env` file secure and never commit it to version control
- The `.gitignore` file is already configured to exclude `.env`
- Your session string provides full access to your Telegram account - keep it private

## License

ISC
