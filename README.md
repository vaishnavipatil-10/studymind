# StudyMind AI 🧠📚

StudyMind AI is an AI-powered study assistant that allows students to upload their PDF notes and ask questions based on the uploaded study material.

The application uses Retrieval-Augmented Generation (RAG) to retrieve relevant information from the uploaded notes and generate context-based answers using a local AI model.

## ✨ Features

- 📄 Upload PDF study notes
- 💬 Ask questions about the uploaded notes
- 🔍 Retrieve relevant information from the study material
- 🤖 Generate answers using a local AI model
- 📚 Answer questions based on the uploaded content

## 🧠 How It Works

1. The user uploads a PDF containing study notes.
2. The backend processes the document.
3. The text is divided into smaller chunks.
4. Relevant chunks are retrieved based on the user's question.
5. The retrieved context is sent to the AI model.
6. The AI generates an answer based on the study material.

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Java
- Spring Boot
- LangChain4j

### AI
- Ollama
- Llama 3.2
- Retrieval-Augmented Generation (RAG)

## 📁 Project Structure

studymind/
├── backend/
├── frontend/
└── README.md

## 🚀 Current Status

The core RAG pipeline is working successfully:

- PDF upload ✅
- Document processing ✅
- Relevant context retrieval ✅
- Local AI model integration ✅
- Question answering from uploaded notes ✅

## 🔮 Future Improvements

- Improve response speed
- Add support for multiple documents
- Show source references
- Add chat history
- Generate summaries and quizzes
- Improve the user interface
