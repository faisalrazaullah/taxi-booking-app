import { useState } from 'react'
import './App.css'

function App() {
  const [pickup, setPickup] = useState('')
  const [drop, setDrop] = useState('')
  const [time, setTime] = useState('')
  const [confirmation, setConfirmation] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (pickup && drop && time) {
      setConfirmation(`✅ Ride from ${pickup} to ${drop} at ${time} confirmed!`)
      setPickup('')
      setDrop('')
      setTime('')
    } else {
      setConfirmation('⚠️ Please fill all fields.')
    }
  }

  return (
    <div className="container">
      <h1>🚖 QuickRide</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Pickup Location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
        />
        <input
          type="text"
          placeholder="Drop Location"
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
        />
        <input
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button type="submit">Book Ride</button>
      </form>
      <p>{confirmation}</p>
    </div>
  )
}

export default App
