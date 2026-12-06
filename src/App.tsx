import { useState } from 'react'
import { Navbar } from './components/pages/Navbar'
import './App.css'
import { SearchBar } from './components/pages/SearchBar'
import { Login } from './components/pages/Login'
import { SignUp } from './components/pages/Signup'


function App() {
  const [authView, setAuthView] = useState<'login' | 'signup' | null>(null)

  return (
    <>
      <Navbar onLoginClick={() => setAuthView('login')} />
      <SearchBar/>
      {authView === 'login' && (
        <Login
          onClose={() => setAuthView(null)}
          onSignUpClick={() => setAuthView('signup')}
        />
      )}
      {authView === 'signup' && (
        <SignUp
          onClose={() => setAuthView(null)}
          onLoginClick={() => setAuthView('login')}
        />
      )}
    </>
  )
}

export default App
