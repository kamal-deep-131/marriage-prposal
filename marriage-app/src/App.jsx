import { useState, useRef, useEffect, useCallback } from 'react'
import './App.css'

// Animation stages for the ceremony
const STAGES = {
  IDLE: 'idle',                      // Photos uploaded, waiting to start
  COUPLE_ENTER: 'couple_enter',      // Couple walks in
  MALA_APPEAR: 'mala_appear',        // Malas appear floating from sky
  MALA_TO_HANDS: 'mala_to_hands',    // Malas float into each person's hands
  GROOM_GARLANDS: 'groom_garlands',  // Groom moves mala towards bride
  GROOM_WEARS: 'groom_wears',        // Mala lands on bride's neck
  BRIDE_GARLANDS: 'bride_garlands',  // Bride moves mala towards groom
  BRIDE_WEARS: 'bride_wears',        // Mala lands on groom's neck
  CELEBRATE: 'celebrate',            // Final celebration with flowers & effects
}

const STAGE_MESSAGES = {
  [STAGES.IDLE]: '🙏 Click "Start Ceremony" to begin the Jaimala!',
  [STAGES.COUPLE_ENTER]: '🚶 The couple enters the mandap...',
  [STAGES.MALA_APPEAR]: '🌺 The sacred Jaimalas appear...',
  [STAGES.MALA_TO_HANDS]: '🤲 Malas float into their hands...',
  [STAGES.GROOM_GARLANDS]: '🤵 The Groom raises the Jaimala for the Bride...',
  [STAGES.GROOM_WEARS]: '👰 Groom places the mala on the Bride! 🌸',
  [STAGES.BRIDE_GARLANDS]: '👰 Now the Bride raises the Jaimala for the Groom...',
  [STAGES.BRIDE_WEARS]: '🤵 Bride places the mala on the Groom! 🌸',
  [STAGES.CELEBRATE]: '🎉 Jaimala complete! Subh Vivah! 💕🎊',
}

function App() {
  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)
  const [stage, setStage] = useState(STAGES.IDLE)
  const [ceremonyStarted, setCeremonyStarted] = useState(false)
  const fileInput1 = useRef(null)
  const fileInput2 = useRef(null)
  const timeoutsRef = useRef([])

  const handleImageUpload = (e, setImage) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setImage(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(t => clearTimeout(t))
    timeoutsRef.current = []
  }, [])

  const addTimeout = useCallback((fn, delay) => {
    const t = setTimeout(fn, delay)
    timeoutsRef.current.push(t)
    return t
  }, [])

  const startCeremony = useCallback(() => {
    setCeremonyStarted(true)
    setStage(STAGES.COUPLE_ENTER)

    // AI-driven automatic ceremony timeline
    addTimeout(() => setStage(STAGES.MALA_APPEAR), 2000)
    addTimeout(() => setStage(STAGES.MALA_TO_HANDS), 4000)
    addTimeout(() => setStage(STAGES.GROOM_GARLANDS), 6500)
    addTimeout(() => setStage(STAGES.GROOM_WEARS), 9000)
    addTimeout(() => setStage(STAGES.BRIDE_GARLANDS), 11500)
    addTimeout(() => setStage(STAGES.BRIDE_WEARS), 14000)
    addTimeout(() => setStage(STAGES.CELEBRATE), 16500)
  }, [addTimeout])

  const reset = useCallback(() => {
    clearTimeouts()
    setImage1(null)
    setImage2(null)
    setStage(STAGES.IDLE)
    setCeremonyStarted(false)
    if (fileInput1.current) fileInput1.current.value = ''
    if (fileInput2.current) fileInput2.current.value = ''
  }, [clearTimeouts])

  const replayCeremony = useCallback(() => {
    clearTimeouts()
    setStage(STAGES.IDLE)
    setCeremonyStarted(false)
    setTimeout(() => startCeremony(), 300)
  }, [clearTimeouts, startCeremony])

  useEffect(() => {
    return () => clearTimeouts()
  }, [clearTimeouts])

  // Check if stage is at or past a given stage
  const isAtLeast = (target) => {
    const order = Object.values(STAGES)
    return order.indexOf(stage) >= order.indexOf(target)
  }

  // SVG Mala (garland) component
  const MalaSVG = () => (
    <svg viewBox="0 0 140 50" width="140" height="50" xmlns="http://www.w3.org/2000/svg">
      {/* Garland arc */}
      <path d="M10 5 Q70 55 130 5" fill="none" stroke="#2d8a4e" strokeWidth="3" />
      {/* Flowers */}
      {[
        { cx: 15, cy: 10 },
        { cx: 30, cy: 22 },
        { cx: 48, cy: 32 },
        { cx: 70, cy: 38 },
        { cx: 92, cy: 32 },
        { cx: 110, cy: 22 },
        { cx: 125, cy: 10 },
      ].map((pos, i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map((angle, j) => (
            <ellipse
              key={j}
              cx={pos.cx} cy={pos.cy}
              rx="4" ry="7"
              fill={i % 3 === 0 ? '#ff6b35' : i % 3 === 1 ? '#ffcc02' : '#ff1744'}
              opacity="0.9"
              transform={`rotate(${angle} ${pos.cx} ${pos.cy})`}
            />
          ))}
          <circle cx={pos.cx} cy={pos.cy} r="3" fill="#ffeb3b" />
        </g>
      ))}
    </svg>
  )

  // Worn mala around neck
  const WornMala = () => (
    <svg className="worn-mala" viewBox="0 0 180 60" width="180" height="60" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 0 Q90 70 175 0" fill="none" stroke="#2d8a4e" strokeWidth="3.5" />
      {[
        { cx: 12, cy: 5 },
        { cx: 30, cy: 18 },
        { cx: 52, cy: 30 },
        { cx: 75, cy: 38 },
        { cx: 90, cy: 40 },
        { cx: 105, cy: 38 },
        { cx: 128, cy: 30 },
        { cx: 150, cy: 18 },
        { cx: 168, cy: 5 },
      ].map((pos, i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map((angle, j) => (
            <ellipse key={j} cx={pos.cx} cy={pos.cy}
              rx="4" ry="7"
              fill={i % 3 === 0 ? '#ff6b35' : i % 3 === 1 ? '#ffcc02' : '#ff1744'}
              opacity="0.9"
              transform={`rotate(${angle} ${pos.cx} ${pos.cy})`}
            />
          ))}
          <circle cx={pos.cx} cy={pos.cy} r="3" fill="#ffeb3b" />
        </g>
      ))}
    </svg>
  )

  // Mandap top
  const MandapTop = () => (
    <div className="mandap-top">
      <svg viewBox="0 0 700 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 100 Q350 -30 700 100" fill="none" stroke="#c9a227" strokeWidth="6" />
        <path d="M20 100 Q350 -10 680 100" fill="none" stroke="#c9a227" strokeWidth="3" />
        {[100, 200, 300, 350, 400, 500, 600].map((x, i) => {
          const y = 100 - Math.sin((x / 700) * Math.PI) * 100
          return (
            <g key={i}>
              <line x1={x} y1={y + 10} x2={x} y2={y + 40} stroke="#c9a227" strokeWidth="1.5" />
              <circle cx={x} cy={y + 45} r="5" fill="#ff6b35" />
              <circle cx={x} cy={y + 45} r="3" fill="#ffcc02" />
            </g>
          )
        })}
        <g transform="translate(350, 10)">
          <polygon points="0,-15 8,-5 15,5 0,12 -15,5 -8,-5" fill="#c9a227" />
          <circle cx="0" cy="0" r="5" fill="#ff1744" />
        </g>
      </svg>
    </div>
  )

  // Flower shower (only during celebration)
  const FlowerParticles = () => (
    <div className="flower-particles">
      {Array.from({ length: 40 }).map((_, i) => (
        <div key={i} className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
            fontSize: `${14 + Math.random() * 18}px`,
            opacity: 0.8 + Math.random() * 0.2,
          }}
        >
          {['🌸', '🌺', '🌼', '🪷', '💐', '🎊', '✨'][Math.floor(Math.random() * 7)]}
        </div>
      ))}
    </div>
  )

  const bothUploaded = image1 && image2

  return (
    <div className="app">
      <div className="bg-pattern" />

      <h1 className="title">💒 AI Wedding Jaimala Maker 💒</h1>
      <p className="subtitle">Upload two photos — AI will animate a beautiful Jaimala ceremony! 🤖✨</p>

      {/* Upload Section */}
      <div className="upload-section">
        <div className="upload-card">
          <div className={`upload-box ${image1 ? 'has-image' : ''}`}
            onClick={() => !ceremonyStarted && fileInput1.current?.click()}>
            {image1 ? <img src={image1} alt="Groom" />
              : <div className="upload-placeholder">
                  <span className="upload-icon">🤵</span><span>Upload Groom</span>
                </div>}
          </div>
          <input type="file" accept="image/*" ref={fileInput1}
            onChange={(e) => handleImageUpload(e, setImage1)} hidden />
          <label>Groom</label>
        </div>
        <div className="upload-card">
          <div className={`upload-box ${image2 ? 'has-image' : ''}`}
            onClick={() => !ceremonyStarted && fileInput2.current?.click()}>
            {image2 ? <img src={image2} alt="Bride" />
              : <div className="upload-placeholder">
                  <span className="upload-icon">👰</span><span>Upload Bride</span>
                </div>}
          </div>
          <input type="file" accept="image/*" ref={fileInput2}
            onChange={(e) => handleImageUpload(e, setImage2)} hidden />
          <label>Bride</label>
        </div>
      </div>

      {/* Start Ceremony Button */}
      {bothUploaded && !ceremonyStarted && (
        <div className="start-section">
          <button className="start-btn" onClick={startCeremony}>
            🕉️ Start Jaimala Ceremony 🕉️
          </button>
          <p className="ai-note">🤖 AI will automatically animate the garland exchange</p>
        </div>
      )}

      {/* Wedding Scene */}
      {bothUploaded && ceremonyStarted && (
        <div className="scene-wrapper">
          {/* Stage narration */}
          <div className={`narration ${stage === STAGES.CELEBRATE ? 'celebrate-text' : ''}`}>
            <span className="ai-badge">🤖 AI</span>
            {STAGE_MESSAGES[stage]}
          </div>

          {/* Progress bar */}
          <div className="progress-bar">
            <div className="progress-fill"
              style={{
                width: `${(Object.values(STAGES).indexOf(stage) / (Object.values(STAGES).length - 1)) * 100}%`
              }}
            />
          </div>

          <div className="wedding-scene">
            {/* Celebration flower shower */}
            {stage === STAGES.CELEBRATE && <FlowerParticles />}

            <MandapTop />
            <div className="pillar pillar-left" />
            <div className="pillar pillar-right" />
            <div className="stage-floor" />

            {/* === FLOATING MALAS (appear from sky) === */}
            {isAtLeast(STAGES.MALA_APPEAR) && !isAtLeast(STAGES.MALA_TO_HANDS) && (
              <>
                <div className="floating-mala floating-mala-left mala-descend">
                  <MalaSVG />
                </div>
                <div className="floating-mala floating-mala-right mala-descend">
                  <MalaSVG />
                </div>
              </>
            )}

            {/* === MALAS IN HANDS === */}
            {isAtLeast(STAGES.MALA_TO_HANDS) && !isAtLeast(STAGES.GROOM_GARLANDS) && (
              <>
                <div className="hand-mala hand-mala-groom mala-to-hand-left">
                  <MalaSVG />
                </div>
                <div className="hand-mala hand-mala-bride mala-to-hand-right">
                  <MalaSVG />
                </div>
              </>
            )}

            {/* === GROOM'S MALA MOVING TO BRIDE === */}
            {isAtLeast(STAGES.GROOM_GARLANDS) && !isAtLeast(STAGES.GROOM_WEARS) && (
              <>
                <div className="hand-mala groom-giving-mala">
                  <MalaSVG />
                </div>
                {/* Bride's mala still in her hand */}
                <div className="hand-mala hand-mala-bride">
                  <MalaSVG />
                </div>
              </>
            )}

            {/* === GROOM WEARS ON BRIDE — Mala now on bride's neck === */}
            {isAtLeast(STAGES.GROOM_WEARS) && (
              <div className="worn-mala-container worn-on-bride">
                <WornMala />
              </div>
            )}

            {/* === BRIDE'S MALA MOVING TO GROOM (after groom wore on bride) === */}
            {isAtLeast(STAGES.GROOM_WEARS) && !isAtLeast(STAGES.BRIDE_GARLANDS) && (
              <div className="hand-mala hand-mala-bride">
                <MalaSVG />
              </div>
            )}
            {isAtLeast(STAGES.BRIDE_GARLANDS) && !isAtLeast(STAGES.BRIDE_WEARS) && (
              <div className="hand-mala bride-giving-mala">
                <MalaSVG />
              </div>
            )}

            {/* === BRIDE WEARS ON GROOM — Mala now on groom's neck === */}
            {isAtLeast(STAGES.BRIDE_WEARS) && (
              <div className="worn-mala-container worn-on-groom">
                <WornMala />
              </div>
            )}

            {/* === COUPLE === */}
            <div className="couple-container">
              {/* Groom */}
              <div className={`person groom ${isAtLeast(STAGES.COUPLE_ENTER) ? 'enter-left' : 'hidden-person'}`}>
                <div className={`photo-frame groom-frame ${stage === STAGES.CELEBRATE ? 'celebrate-glow' : ''}`}>
                  <img src={image1} alt="Groom" />
                  {/* Worn mala overlay on groom */}
                  {isAtLeast(STAGES.BRIDE_WEARS) && (
                    <div className="neck-mala neck-mala-appear">
                      <WornMala />
                    </div>
                  )}
                </div>
                <div className="person-label">Groom</div>
              </div>

              {/* Center */}
              <div className="center-decor">
                {isAtLeast(STAGES.CELEBRATE) && <div className="heart-pulse">❤️</div>}
                <div className="om">{isAtLeast(STAGES.CELEBRATE) ? '🎉' : '🕉️'}</div>
              </div>

              {/* Bride */}
              <div className={`person bride ${isAtLeast(STAGES.COUPLE_ENTER) ? 'enter-right' : 'hidden-person'}`}>
                <div className={`photo-frame bride-frame ${stage === STAGES.CELEBRATE ? 'celebrate-glow' : ''}`}>
                  <img src={image2} alt="Bride" />
                  {/* Worn mala overlay on bride */}
                  {isAtLeast(STAGES.GROOM_WEARS) && (
                    <div className="neck-mala neck-mala-appear">
                      <WornMala />
                    </div>
                  )}
                </div>
                <div className="person-label">Bride</div>
              </div>
            </div>

            {/* Agni */}
            <div className="agni">
              <div className="fire">🔥</div>
              <div className="fire-label">Sacred Agni</div>
            </div>

            {/* Bottom flowers */}
            <div className="bottom-flowers">
              {Array.from({ length: 15 }).map((_, i) => (
                <span key={i} className="floor-flower">
                  {['🌺', '🌸', '🌼', '🪷'][i % 4]}
                </span>
              ))}
            </div>

            {/* Celebration banner */}
            {stage === STAGES.CELEBRATE && (
              <div className="celebrate-banner">
                <span>🎊 शुभ विवाह 🎊</span>
                <span className="english-sub">Happily Married!</span>
              </div>
            )}
          </div>

          <div className="btn-group">
            <button className="reset-btn" onClick={reset}>🔄 New Photos</button>
            {stage === STAGES.CELEBRATE && (
              <button className="replay-btn" onClick={replayCeremony}>🔁 Replay Ceremony</button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
