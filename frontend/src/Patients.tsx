import { useState } from 'react'
import { LoaderCircle, UserPlus } from 'lucide-react'
import { wardStatus } from './wardStatus'
import type { Card } from './types'

interface Props {
  cards: Card[]
  reading: string | null
  onOpen: (id: string) => void
  onAdd: () => void
}

// Every patient on the ward in one clean list. Each row opens that patient.
export default function Patients({ cards, reading, onOpen, onAdd }: Props) {
  const [query, setQuery] = useState('')
  const filteredCards = cards.filter(card =>
    `${card.name} ${card.age} ${card.sex}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  )
  return (
    <article className="page patients-page">
      <header className="page-head">
        <div>
          <h2>Patients</h2>
          <p className="soft">{cards.length} {cards.length === 1 ? 'patient' : 'patients'} on the ward. Select one to open the file.</p>
        </div>
        <div className="actions">
          <button onClick={onAdd}><UserPlus size={18} />Add a patient</button>
        </div>
      </header>

      <div style={{ marginBottom: 16 }}>
        <input
          type="search"
          aria-label="Search patients"
          placeholder="Search by name, age or gender..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #999' }}
        />
        <p className="soft" aria-live="polite">
          Showing {filteredCards.length} of {cards.length} patients
        </p>
      </div>
      {filteredCards.length === 0 && <p>No patients found.</p>}
      <ul className="pt-list">
        <li className="pt-heading" aria-hidden="true">
          <span>Patient</span><span>Ranges alone</span><span>With memory</span>
        </li>
        {filteredCards.map((card) => {
          const memory = wardStatus(card, true)
          const range = wardStatus(card, false)
          const reads = reading === card.id
          return (
            <li key={card.id}>
              <button className={`pt-row ${memory.tone}`} onClick={() => onOpen(card.id)}
                aria-label={`Open ${card.name}, ${card.age}. ${memory.text}`}>
                <span className="pt-who">
                  <strong>{card.name}</strong>
                  <span className="pt-age">{card.age}, {card.sex}</span>
                  <span className="pt-summary">{card.summary}</span>
                </span>
                <span className={`state ${range.tone} pt-range`}><range.Icon size={16} aria-hidden="true" /><span><i>Ranges alone</i>{range.text}</span></span>
                <span className={`state ${memory.tone} pt-mem`}>
                  {reads ? <LoaderCircle className="spin" size={16} /> : <memory.Icon size={16} aria-hidden="true" />}
                  <span><i>With memory</i>{reads ? 'Reading memory' : memory.text}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
