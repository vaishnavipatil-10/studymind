# 🧠 StudyMind AI — RAG-Powered Study Assistant

An AI study assistant that answers questions **from your own uploaded notes** — not from the internet. Upload your PDFs, ask questions, get answers grounded in your actual study material.

> Runs 100% locally. Your data never leaves your device.

---

## ✨ How it works

```
You upload PDF notes
        ↓
LangChain4j splits into chunks + creates embeddings
        ↓
AllMiniLM stores vectors in memory
        ↓
You ask a question
        ↓
System finds most relevant chunks from your notes
        ↓
Llama 3.2 (running locally via Ollama) answers using ONLY your notes
        ↓
Answer appears in chat
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Java 24, Spring Boot 3.5 |
| AI Framework | LangChain4j 0.36.2 |
| LLM | Llama 3.2 via Ollama (runs locally) |
| Embeddings | AllMiniLM-L6-v2 (runs locally) |
| Vector Store | InMemory Embedding Store |
| PDF Parsing | Apache Tika + PDFBox |
| Database | MySQL 8.0 |

---

## 📁 Project Structure

```
studymind/
├── backend/          # Spring Boot RAG pipeline
│   └── src/main/java/com/vaishnavi/studymind/
│       ├── config/           # RagConfig (embeddings, vector store, Ollama)
│       ├── controller/       # REST endpoints (upload, chat)
│       └── service/          # DocumentService, ChatService
└── frontend/         # React chat interface
    └── src/
        ├── services/api.js   # Axios calls to backend
        └── App.jsx           # Chat UI
```

---

## ⚙️ Running Locally

### Prerequisites
- Java 24
- Node.js 18+
- MySQL 8.0
- [Ollama](https://ollama.com) installed

### Step 1 — Pull AI models
```bash
ollama pull llama3.2
ollama pull nomic-embed-text
```

### Step 2 — Start Ollama
```bash
ollama serve
```

### Step 3 — Start Backend
```bash
cd backend
.\mvnw.cmd spring-boot:run   # Windows
./mvnw spring-boot:run       # Mac/Linux
```
Backend runs on `http://localhost:8081`

### Step 4 — Start Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173`

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/documents/upload` | Upload PDF/TXT file for ingestion |
| POST | `/api/chat` | Ask a question, get RAG-powered answer |

---

## 🔮 Upcoming
- Persistent vector storage (ChromaDB/Pinecone)
- Multi-document subject filtering
- Chat history persistence
- Deployment with Gemini API fallback
- Docker Compose setup