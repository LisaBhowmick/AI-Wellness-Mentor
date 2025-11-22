# 🧘‍♂️ AI Wellness Mentor

> A production-ready WhatsApp chatbot powered by local AI to guide your wellness journey.

![License](https://img.shields.io/badge/license-UNLICENSED-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-green.svg)
![TypeScript](https://img.shields.io/badge/typescript-%5E5.0.0-blue.svg)
![Express](https://img.shields.io/badge/express-%5E4.18.2-lightgrey.svg)

**AI Wellness Mentor** is a privacy-focused, WhatsApp-based fitness and wellness companion. It leverages **Ollama** to run the **Llama 3.2** model locally, ensuring your data stays with you while providing intelligent, context-aware coaching.

---

## 🚀 Features

- **💬 WhatsApp Integration**: Seamlessly chat via the WhatsApp Cloud API.
- **🧠 Local Intelligence**: Powered by Llama 3.2 (via Ollama) for private, offline-capable inference.
- **🏋️ Fitness Personas**:
  - **Default**: Supportive online fitness trainer.
  - **Gold's Gym Mode**: Location-specific trainer with knowledge of pricing, amenities, and schedules.
- **⚡ Express.js Architecture**: Lightweight, fast, and scalable Node.js backend.
- **🛡️ Type-Safe**: Built entirely with TypeScript.

---

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **LLM Engine**: [Ollama](https://ollama.com/)
- **Messaging**: [WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/)

---

## 🏁 Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **npm** or **yarn**
- **Ollama** installed and running
- **Meta Developer Account** (for WhatsApp Cloud API)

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

### 3. Configuration

Create a `.env` file in the root directory:

```env
# Server
PORT=3000

# WhatsApp Cloud API
WHATSAPP_CLOUD_API_VERSION=v21.0
WHATSAPP_CLOUD_API_PHONE_NUMBER_ID=your_phone_id
WHATSAPP_CLOUD_API_ACCESS_TOKEN=your_access_token
WHATSAPP_CLOUD_API_WEBHOOK_VERIFICATION_TOKEN=your_verify_token

# Ollama
OLLAMA_HOST=http://localhost:11434
```

### 4. Run the Application

**Development Mode:**
```bash
npm run start:dev
```

**Production Build:**
```bash
npm run build
npm start
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server health check |
| `GET` | `/whatsapp/webhook` | WhatsApp webhook verification |
| `POST` | `/whatsapp/webhook` | Receives incoming messages |

---

## 📂 Project Structure

```
src/
├── ollama/           # LLM service integration
│   └── service.ts
├── prompts/          # System prompts & personas
│   └── systemPrompt.ts
├── whatsapp/         # WhatsApp logic
│   ├── routes.ts     # Express router
│   └── service.ts    # API interaction service
└── server.ts         # Application entry point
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
