//Components
import Header from './Header/Header.jsx'
import InteractiveImage1 from './InteractiveImage/InteractiveImage1.jsx'
import InteractiveImage2 from './InteractiveImage/InteractiveImage2.jsx'
//Styles
import './App.css'

function App() {
  return (
    <>
        <Header />
        <div className='appContainer'>
            <InteractiveImage1 />
            <InteractiveImage2 />
        </div>
    </>
  )
}

export default App
