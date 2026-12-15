import './App.css'

import Header from "./components/Header/Header";
import Footer from './components/Footer/Footer';

import { useTheme } from './contexts/ThemeContext';
import Pages from './routing';



function App() {

  const { theme } = useTheme();

  return (
    <div className={`app-wrapper ${theme}`}>
      <Header />

      <main className="main-content">
        <Pages />
      </main>

      <Footer />
    </div>
  )
}

export default App
