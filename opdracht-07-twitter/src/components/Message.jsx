function Message({ message }) {
  return (
    <article className="message">
      <p className="message-author">Jij</p>
      <p className="message-content">{message.content}</p>
    </article>
  )
}

export default Message
