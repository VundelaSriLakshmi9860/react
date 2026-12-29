
import { useState } from 'react'
import './LiveTextPreview.css'

function LiveTextPreview() {
  const [text, setText] = useState('')

  const remaining = 100 - text.length

  const handleChange = (e) => {
    setText(e.target.value)
  }

  const handleClear = () => {
    setText('')
  }

  return (
    <div className="preview-card">
      <h1>Live Text Preview</h1>

      <textarea
        value={text}
        onChange={handleChange}
        maxLength={100}
        placeholder="Type something here..."
      />

      <div className="character-info">
        <span>
          Characters: <strong>{text.length} / 100</strong>
        </span>

        <span className="remaining">
          Remaining: {remaining}
        </span>
      </div>

      <button className="clear-btn" onClick={handleClear}>
        Clear
      </button>

      <h5>PREVIEW</h5>

      <div className="preview-box">
        {text ? text : 'Nothing to preview yet. Start typing!'}
      </div>
    </div>
  )
}

export default LiveTextPreview
