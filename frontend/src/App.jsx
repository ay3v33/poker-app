import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [msg, setMsg] = useState("Connecting to Dealer...")
  const [status, setStatus] = useState("offline")

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => {
        setMsg(data.message)
        setStatus("online")
      })
      .catch(err => {
        setMsg("Dealer is away: " + err.message)
        setStatus("error")
      })
  }, [])

  return (
    <div className="poker-table">
      <div className="table-felt">
        <h1>♠️ Pi Poker Room ♥️</h1>
        
        <div className={`status-badge ${status}`}>
          {status === 'online' ? '● System Online' : '○ System Offline'}
        </div>

        <div className="message-box">
          <p>{msg}</p>
        </div>

        <div className="player-area">
          <div className="card-slot">?</div>
          <div className="card-slot">?</div>
        </div>

        <button className="join-btn">Sit Down & Play</button>
      </div>
    </div>
  )
}

export default App