import React, { useState } from 'react'
import SearchPage from './pages/SearchPage'
import ResultsPage from './pages/ResultsPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('search')
  const [profileData, setProfileData] = useState(null)
  const [handle, setHandle] = useState('')

  const handleSearch = (newHandle, data) => {
    setHandle(newHandle)
    setProfileData(data)
    setCurrentPage('results')
  }

  const handleBack = () => {
    setCurrentPage('search')
    setProfileData(null)
    setHandle('')
  }

  return (
    <div className="app">
      {currentPage === 'search' ? (
        <SearchPage onSearch={handleSearch} />
      ) : (
        <ResultsPage handle={handle} data={profileData} onBack={handleBack} />
      )}
    </div>
  )
}

export default App