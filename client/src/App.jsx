import './App.css'
import { AuthProvider } from './context/authContext'
import AppRoutes from './routes/AppROutes'

function App() {

  return (<AuthProvider>
    <AppRoutes/>
  </AuthProvider>)
}

export default App
