import React from 'react'
import ReactMarkdown from 'react-markdown'

function ReccomendGameField(props) {
  return (
    <section className='suggested-game-container' aria-live="polite">
          <h2>I Recommends:</h2>
        <ReactMarkdown>{props.recommendations}</ReactMarkdown>
        </section>
  )
}

export default ReccomendGameField