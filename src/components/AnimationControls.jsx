import '../styles/controls.css'

const DANCE_LABELS = {
  bounce: '🐾 바운스',
  spin:   '🌀 스핀',
  wave:   '👋 웨이브',
  groove: '🎶 그루브',
}

export default function AnimationControls({ isPlaying, toggle, currentDance, changeDance, danceStyles }) {
  return (
    <div className="controls">
      <button
        className={`btn-play ${isPlaying ? 'btn-stop' : 'btn-start'}`}
        onClick={toggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="dance-buttons" role="group" aria-label="댄스 스타일 선택">
        {danceStyles.map(style => (
          <button
            key={style}
            className={`btn-dance ${currentDance === style ? 'active' : ''}`}
            onClick={() => changeDance(style)}
            disabled={!isPlaying}
            aria-pressed={currentDance === style}
          >
            {DANCE_LABELS[style]}
          </button>
        ))}
      </div>
    </div>
  )
}
