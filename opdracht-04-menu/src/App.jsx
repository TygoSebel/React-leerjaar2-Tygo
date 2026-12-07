import './App.css'
import MenuList from './components/MenuList.jsx'

function App() {
  return (
    <main className="app">
      <header className="menu-header">
        <p className="eyebrow">Vers bereid, met liefde geserveerd</p>
        <h1>Ons Menu</h1>
        <span className="title-underline" aria-hidden="true" />
      </header>
      <MenuList />
    </main>
  )
}

export default App
