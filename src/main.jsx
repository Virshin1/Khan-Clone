import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import Nav from './components/nav.jsx'
import Info from './components/info.jsx'
// import Boards from './components/boards.jsx'
// import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Nav />
    <Info />
    {/* <App /> */}
  </BrowserRouter>,
)