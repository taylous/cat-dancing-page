import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

export default function DancingCat({ isPlaying, currentDance }) {
  return (
    <div className="cat-stage">
      <div className="cat-shadow" />
      <div
        className={`cat-container ${isPlaying ? `dance-${currentDance}` : 'dance-idle'}`}
      >
        <img src={catSvg} alt="춤추는 고양이" className="cat-image" />
      </div>
      <div className={`music-notes ${isPlaying ? 'notes-active' : ''}`}>
        <span className="note note-1">♪</span>
        <span className="note note-2">♫</span>
        <span className="note note-3">♩</span>
        <span className="note note-4">♬</span>
      </div>
    </div>
  )
}
