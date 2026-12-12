import { useState } from 'react'
import { Navbar } from './components/pages/Navbar'
import './App.css'
import { SearchBar } from './components/pages/SearchBar'
import { Login } from './components/pages/Login'
import { SignUp } from './components/pages/Signup'
import { FlightResultCard } from './components/FlightCard'
import { mockFlightDeals } from './mocks/flightDeals'


function App() {
  const [authView, setAuthView] = useState<'login' | 'signup' | null>(null)
  const [searchBarVersion, setSearchBarVersion] = useState(0)
  const [showFlightResults, setShowFlightResults] = useState(false)

  return (
    <>
      <Navbar
        onLoginClick={() => setAuthView('login')}
        onHomeClick={() => {
          setSearchBarVersion((version) => version + 1)
          setShowFlightResults(false)
        }}
      />
      <SearchBar key={searchBarVersion} onSearch={() => setShowFlightResults(true)} />
      {showFlightResults && (
        <section
          aria-labelledby="flight-results-heading"
          className="mx-auto w-full max-w-7xl space-y-4 px-4 pb-12 sm:px-6 lg:px-8"
        >
          <h2 id="flight-results-heading" className="text-xl font-semibold">
            Flight deals
          </h2>
          {mockFlightDeals.map(({ id, ...deal }) => (
            <FlightResultCard
              key={id}
              {...deal}
              onSelect={() => console.log("Selected", id)}
              onToggleSave={(saved) => console.log(id, saved)}
            />
          ))}
        </section>
      )}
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
