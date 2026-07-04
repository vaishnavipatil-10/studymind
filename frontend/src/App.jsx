import { useState } from 'react'
import { uploadDocument, sendMessage } from './services/api'
import { Upload, Send, FileText, Bot, User, Loader2 } from 'lucide-react'

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! Upload your study notes and ask me anything about them.'
    }
  ])
  const [input, setInput] = useState('')
  const [uploading, setUploading] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      await uploadDocument(file)
      setUploadedFiles(prev => [...prev, file.name])
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `✅ "${file.name}" uploaded and processed. You can now ask questions about it.`
      }])
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Upload failed. Make sure the backend is running.'
      }])
    } finally {
      setUploading(false)
    }
  }

  const handleSend = async () => {
    if (!input.trim() || thinking) return
    const question = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: question }])
    setThinking(true)
    try {
      const res = await sendMessage(question)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: res.data.answer
      }])
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Error getting answer. Make sure Ollama is running.'
      }])
    } finally {
      setThinking(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-violet-600 p-2 rounded-xl">
            <Bot size={20} />
          </div>
          <div>
            <h1 className="font-bold text-white">StudyMind AI</h1>
            <p className="text-xs text-gray-500">RAG-powered study assistant</p>
          </div>
        </div>

        {/* Upload button */}
        <label className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-colors
          ${uploading ? 'bg-gray-800 text-gray-500' : 'bg-violet-600 hover:bg-violet-700 text-white'}`}>
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
          {uploading ? 'Processing...' : 'Upload Notes'}
          <input type="file" className="hidden" accept=".pdf,.txt,.docx" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>

      {/* Uploaded files */}
      {uploadedFiles.length > 0 && (
        <div className="px-6 py-2 border-b border-gray-800 flex gap-2 flex-wrap">
          {uploadedFiles.map((f, i) => (
            <span key={i} className="flex items-center gap-1.5 bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full">
              <FileText size={12} />
              {f}
            </span>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0
              ${msg.role === 'user' ? 'bg-violet-600' : 'bg-gray-800'}`}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`max-w-2xl px-4 py-3 rounded-2xl text-sm leading-relaxed
              ${msg.role === 'user'
                ? 'bg-violet-600 text-white rounded-tr-sm'
                : 'bg-gray-900 text-gray-100 rounded-tl-sm border border-gray-800'}`}>
              {msg.content}
            </div>
          </div>
        ))}

        {thinking && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-gray-900 border border-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{animationDelay:'0ms'}}/>
                <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{animationDelay:'150ms'}}/>
                <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{animationDelay:'300ms'}}/>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-800 px-6 py-4">
        <div className="flex gap-3 items-end">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your uploaded notes..."
            rows={1}
            className="flex-1 bg-gray-900 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors placeholder-gray-600 resize-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || thinking}
            className="bg-violet-600 hover:bg-violet-700 disabled:bg-gray-800 disabled:text-gray-600 text-white p-3 rounded-xl transition-colors flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-xs text-gray-600 mt-2 text-center">
          Powered by Llama 3.2 + LangChain4j · Runs 100% locally · Your data never leaves your device
        </p>
      </div>
    </div>
  )
}