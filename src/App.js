import './App.css';
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';
import Sections from './Components/Sections ';

function App() {
  return (
    <div className='h-full' style={{color:"#cecef1ff", backgroundColor:"#0f0258ff"}} >
      <Navbar />
      <Sections/>
      <Footer/>
    </div>
  );
}

export default App;

