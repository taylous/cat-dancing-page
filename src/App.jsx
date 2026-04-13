import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'
import './App.css'

export default function App() {
  const { isPlaying, toggle, currentDance, changeDance, danceStyles } = useAnimation()

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="title">🐱 댄싱 캣</h1>
        <p className="subtitle">춤추는 고양이를 만나보세요!</p>
      </header>

      <main className="app-main">
        <div className="card">
          <DancingCat isPlaying={isPlaying} currentDance={currentDance} />
          <AnimationControls
            isPlaying={isPlaying}
            toggle={toggle}
            currentDance={currentDance}
            changeDance={changeDance}
            danceStyles={danceStyles}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>Made with ❤️ & React</p>
      </footer>
    </div>
  )
}
