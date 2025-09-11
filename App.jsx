
import './App.css' ;
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './component/Navbar/Navbar.jsx' ;
import Activesidebar from './component/Sidebar/Activesidebar.jsx' ;
import Videos from './component/Video/Videos.jsx';
function App() {

  return (
    <>
      <Navbar />
      <Videos />
    </>
  )
}

export default App
