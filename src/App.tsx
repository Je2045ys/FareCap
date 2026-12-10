import { useState } from 'react'
import { Navbar } from './components/pages/Navbar'
import './App.css'
import { SearchBar } from './components/pages/SearchBar'
import { Login } from './components/pages/Login'
import { SignUp } from './components/pages/Signup'


function App() {
  const [authView, setAuthView] = useState<'login' | 'signup' | null>(null)
  const [searchBarVersion, setSearchBarVersion] = useState(0)

  return (
    <>
      <Navbar
        onLoginClick={() => setAuthView('login')}
        onHomeClick={() => setSearchBarVersion((version) => version + 1)}
      />
      <SearchBar key={searchBarVersion} />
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
