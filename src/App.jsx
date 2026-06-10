import React from 'react'
import './App.css'
import Header from './Components/Loyut/Header/Header'
import Footer from './Components/Loyut/Footer/Footer'
import Button from './Components/Ui/Button'
import Card from './Components/Ui/Card'
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Button />
      </main>

      <Footer />
    </div>
  );
}

export default App