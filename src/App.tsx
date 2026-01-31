import Presentacion from './pages/Presentacion'
import Sobremi from './pages/Sobremi'
import Credenciales from './pages/Credenciales'
import Portafolio from './pages/Portafolio'

function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center gap-32 py-40">
      <Presentacion />
      <Sobremi />
      <Credenciales />
      <Portafolio />

    </div>
  )
}

export default App