# 🧘‍♂️ AI Wellness Mentor

> A production-ready Telegram chatbot powered by local AI to guide your wellness journey.

![License](https://img.shields.io/badge/license-UNLICENSED-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-green.svg)
![TypeScript](https://img.shields.io/badge/typescript-%5E5.0.0-blue.svg)
![Express](https://img.shields.io/badge/express-%5E4.18.2-lightgrey.svg)

**AI Wellness Mentor** is a privacy-focused, Telegram-based fitness and wellness companion. It leverages **Ollama** to run the **Llama 3.2** model locally, ensuring your data stays with you while providing intelligent, context-aware coaching.

---

## 🚀 Features

- **💬 Telegram Integration**: Seamlessly chat via Telegram Bot API.
- **🧠 Local Intelligence**: Powered by Llama 3.2 (via Ollama) for private, offline-capable inference.
- **💾 Conversation Memory**: Upstash Redis integration for contextual, multi-turn conversations.
- **🏋️ Fitness Personas**:
  - **Default**: Supportive online fitness trainer.
  - **Gold's Gym Mode**: Location-specific trainer with knowledge of pricing, amenities, and schedules.
- **⚡ Express.js Architecture**: Lightweight, fast, and scalable Node.js backend.
- **🛡️ Type-Safe**: Built entirely with TypeScript.
- **🔄 Dual Mode Support**: Webhook (production) or polling (development) modes.

---

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **LLM Engine**: [Ollama](https://ollama.com/)
- **Messaging**: [Telegram Bot API](https://core.telegram.org/bots/api)
- **Context Storage**: [Upstash Redis](https://upstash.com/) (cloud-based conversation history)

---

## 🏁 Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **npm** or **yarn**
- **Ollama** installed and running
- **Telegram Account** (to create a bot)

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/AI-Wellness-Mentor.git
cd AI-Wellness-Mentor
npm install
```

### 2. Setup Local AI

Ensure Ollama is running and pull the required model:

```bash
ollama pull llama3.2:3b-instruct-q4_K_M
```

### 3. Setup Upstash Redis (Conversation History)

The bot uses Upstash Redis to store conversation history, enabling contextual, multi-turn conversations.

#### Create a Free Upstash Redis Database

1. Go to [Upstash Console](https://console.upstash.com/)
2. Sign up or log in
3. Click **Create Database**
4. Choose a name (e.g., "ai-wellness-mentor")
5. Select a region close to you
6. Click **Create**
7. Copy the **REST URL** and **REST Token** from the database details

> **Note**: The free tier includes 10,000 commands/day, which is sufficient for personal use.

#### Optional: Skip Redis (No Conversation Memory)

If you don't want conversation history, you can skip this step. The bot will work without Redis, but won't remember previous messages in the conversation.

### 4. Create Your Telegram Bot

1. Open Telegram and search for [@BotFather](https://t.me/botfather)
2. Send `/newbot` and follow the prompts
3. Choose a name (e.g., "AI Wellness Mentor")
4. Choose a username (e.g., "ai_wellness_mentor_bot")
5. **Save the bot token** - you'll need it for configuration

Example token format: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`

### 5. Configuration

Create a `.env` file in the root directory:

#### For Local Development (Polling Mode - Recommended)

```env
# Telegram Bot API
TELEGRAM_BOT_TOKEN=your_bot_token_from_botfather
TELEGRAM_WEBHOOK_URL=

# Ollama Configuration
OLLAMA_HOST=http://localhost:11434

# Upstash Redis Configuration (for conversation history)
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token

# Context Settings
CONVERSATION_HISTORY_LIMIT=10

# Server Configuration
PORT=3000
```

Leave `TELEGRAM_WEBHOOK_URL` empty to use **polling mode** - perfect for local development without needing HTTPS.

#### For Production (Webhook Mode)

```env
# Telegram Bot API
TELEGRAM_BOT_TOKEN=your_bot_token_from_botfather
TELEGRAM_WEBHOOK_URL=https://your-domain.com

# Ollama Configuration
OLLAMA_HOST=http://localhost:11434

# Server Configuration
PORT=3000
```

For webhook mode, you need an HTTPS URL. For local testing with webhooks, use [ngrok](https://ngrok.com/):

```bash
# In a separate terminal
ngrok http 3000

# Copy the HTTPS URL (e.g., https://abc123.ngrok.io) to TELEGRAM_WEBHOOK_URL
```

### 6. Run the Application

**Development Mode (with auto-reload):**
```bash
npm run start:dev
```

**Production Build:**
```bash
npm run build
npm start
```

### 7. Test Your Bot

1. Open Telegram
2. Search for your bot by username
3. Start a conversation with `/start`
4. Send any fitness-related question!

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server health check |
| `GET` | `/telegram/status` | Bot status and mode info |
| `POST` | `/telegram/webhook` | Telegram webhook endpoint (webhook mode only) |

---

## 📂 Project Structure

```
src/
├── ollama/           # LLM service integration
│   └── service.ts
├── prompts/          # System prompts & personas
│   └── systemPrompt.ts
├── redis/            # Conversation history storage
│   └── service.ts
├── telegram/         # Telegram bot logic
│   ├── routes.ts     # Express router
│   └── service.ts    # Bot service & handlers
└── server.ts         # Application entry point
```

---

## 🤖 Bot Modes

### Polling Mode (Development)
- ✅ No HTTPS required
- ✅ Works on localhost
- ✅ Easier for development
- ⚠️ Server actively requests updates from Telegram

**When to use**: Local development, testing

### Webhook Mode (Production)
- ✅ More efficient
- ✅ Telegram pushes updates to your server
- ⚠️ Requires HTTPS
- ⚠️ Requires public URL

**When to use**: Production deployment, VPS/cloud hosting

---

## 🎯 Usage Examples

### Default Fitness Trainer Mode

```
You: I want to lose 10kg in 3 months
Bot: That's a realistic goal! Let me help you create a plan...
```

### Activate Gold's Gym Trainer Mode

```
You: Activate trainer mode for Gold's Gym
Bot: [Switches to Gold's Gym Kolkata trainer persona]
You: What are your membership packages?
Bot: [Provides detailed pricing and amenities]
```

### Change Personality Style

```
You: I want my coach to be a friendly fitness bro
Bot: [Adopts casual, motivational tone]
```

---

## 🔧 Troubleshooting

### Bot not responding?

1. Check if Ollama is running: `ollama list`
2. Verify bot token in `.env`
3. Check server logs for errors
4. In webhook mode, verify HTTPS URL is accessible

### "Cannot find module" errors?

```bash
rm -rf node_modules package-lock.json
npm install
```

### Ollama connection issues?

```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# Restart Ollama if needed
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is currently UNLICENSED.

---

## 🙏 Acknowledgments

- [Ollama](https://ollama.com/) for local LLM inference
- [Telegram Bot API](https://core.telegram.org/bots) for messaging platform
- [Meta's Llama](https://llama.meta.com/) for the base model
