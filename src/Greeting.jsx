import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'

const colors = ['#8ff0c4', '#0a7050', '#ffd24a', '#ff7a59', '#ffffff']

// Fires confetti from both sides. Skipped for visitors who turn animations off.
function celebrate() {
  const shared = { particleCount: 110, spread: 75, startVelocity: 55, colors, disableForReducedMotion: true }
  const burst = () => {
    confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.75 } })
    confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.75 } })
  }
  burst()
  setTimeout(burst, 450)
}

function Greeting() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const closeRef = useRef(null)

  function close() {
    setOpen(false)
    buttonRef.current.focus()
  }

  useEffect(() => {
    if (!open) return
    closeRef.current.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        type="button"
        className="name-button"
        ref={buttonRef}
        onClick={() => {
          setOpen(true)
          celebrate()
        }}
      >
        <span>Hello,</span> RAMYA
      </button>
      {open && (
        <div className="greeting-backdrop" onClick={close}>
          <div
            className="greeting"
            role="dialog"
            aria-modal="true"
            aria-labelledby="greeting-text"
            onClick={(e) => e.stopPropagation()}
          >
            <p id="greeting-text">Holiday greetings from Ramya!</p>
            <button type="button" ref={closeRef} onClick={close}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Greeting
