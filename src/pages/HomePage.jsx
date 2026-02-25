import { useEffect } from 'react'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Home'
  }, [])

  return (
    <div>
      <h2>Home</h2>
      
      <ul>
        <h1>Make healthy life with fresh grocery</h1>
        <h2>Groceries to Your Door</h2>
      </ul>
    </div>
  )
}
