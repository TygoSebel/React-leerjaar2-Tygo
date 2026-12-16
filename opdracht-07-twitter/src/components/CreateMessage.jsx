function CreateMessage({ message, onMessageChange, onSubmit }) {
  return (
    <form className="composer" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="new-message">
        Wat wil je delen?
      </label>
      <textarea
        id="new-message"
        value={message}
        onChange={(event) => onMessageChange(event.target.value)}
        placeholder="Wat gebeurt er?"
        maxLength={280}
      />
      <div className="composer-footer">
        <span aria-live="polite">{message.length}/280</span>
        <button className="post-button" type="submit" disabled={!message.trim()}>
          Plaatsen
        </button>
      </div>
    </form>
  )
}

export default CreateMessage
