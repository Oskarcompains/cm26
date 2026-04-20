import { useState } from 'react'

export default function InboxScreen({ inbox, onMarkRead }) {
  const [selected, setSelected] = useState(null)

  function open(msg) {
    setSelected(msg)
    if (!msg.read) onMarkRead(msg.id)
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      <div style={{ width: 260, borderRight: '1px solid #9a9784', overflow: 'auto' }}>
        <div style={{ padding: '4px 6px', background: '#bab7a4', borderBottom: '1px solid #9a9784', fontSize: 10, fontWeight: 'bold' }}>
          INBOX ({inbox.filter(m => !m.read).length} unread)
        </div>
        {inbox.map(msg => (
          <div key={msg.id} onClick={() => open(msg)}
            style={{ padding: '6px 8px', borderBottom: '1px solid #ddd', cursor: 'pointer',
              background: selected?.id === msg.id ? '#b0c890' : msg.read ? '#f5f2e8' : '#fffcf0',
              fontWeight: msg.read ? 'normal' : 'bold' }}>
            <div style={{ fontSize: 11, color: '#1a1a0a' }}>{msg.from}</div>
            <div style={{ fontSize: 10, color: '#555' }}>{msg.subject}</div>
            <div style={{ fontSize: 9, color: '#888' }}>{msg.date}</div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: 16, overflow: 'auto' }}>
        {selected ? (
          <>
            <div style={{ fontWeight: 'bold', fontSize: 13, marginBottom: 4 }}>{selected.subject}</div>
            <div style={{ fontSize: 10, color: '#555', marginBottom: 12 }}>From: {selected.from} · {selected.date}</div>
            <div style={{ fontSize: 11, lineHeight: 1.7, color: '#1a1a0a' }}>{selected.body}</div>
          </>
        ) : (
          <div style={{ color: '#888', fontSize: 11, marginTop: 20 }}>Select a message to read.</div>
        )}
      </div>
    </div>
  )
}
