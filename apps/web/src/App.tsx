import { AnimatedBackground } from './components/AnimatedBackground'
import { LoginPage } from './components/LoginPage'

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <AnimatedBackground />
      <LoginPage />
    </div>
  )
}

export default App
