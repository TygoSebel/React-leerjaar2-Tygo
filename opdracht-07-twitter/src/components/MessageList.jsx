import Message from './Message.jsx'

function MessageList({ messages }) {
  return (
    <section className="message-list" aria-labelledby="message-list-title">
      <h2 id="message-list-title">Berichten</h2>
      {messages.length === 0 ? (
        <p className="empty-state">Er zijn nog geen berichten. Plaats het eerste!</p>
      ) : (
        messages.map((message) => <Message key={message.id} message={message} />)
      )}
    </section>
  )
}

export default MessageList
