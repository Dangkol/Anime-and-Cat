import React from 'react'
import './Cards.css'

const Cards = ({ dattebayoData }) => (
  <div className="cards-container">
    {dattebayoData?.map((character) => (
      <div className="card" key={character.id}>
        <img src={character.images?.[0]} alt={character.name} />
        <h2>{character.name}</h2>
      </div>
    ))}
  </div>
)

export default Cards


