import { useState } from 'react'
import './App.css'
import CreateMessage from './components/CreateMessage.jsx'
import MessageList from './components/MessageList.jsx'

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  function handleSubmit(event) {
    event.preventDefault()
    const content = message.trim()

    if (!content) {
      return
    }

    setMessages((currentMessages) => [
      { id: Date.now(), content },
      ...currentMessages,
    ])
    setMessage('')
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Twitter</h1>
        <p>Deel je gedachten met de wereld.</p>
      </header>
      <CreateMessage
        message={message}
        onMessageChange={setMessage}
        onSubmit={handleSubmit}
      />
      <MessageList messages={messages} />
    </main>
  )
}

export default App
