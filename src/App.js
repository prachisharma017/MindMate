import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Features from './Components/Features';
import FAQs from './Components/FAQs';
import Contact from './Components/Contact';

function App() {
  return (
    <div>
      {/* <Navbar/>
      <Home/> */}

    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path='/features' element={<Features/>}/>
        <Route path='/faqs' element={<FAQs/>}/>
        <Route path='/contact' element={<Contact/>}/>
        </Routes>
      </BrowserRouter>
      
    </div>
     
  );
}

export default App;
