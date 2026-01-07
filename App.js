
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import AboutCollege from './pages/AboutCollege';
import AboutDept from './pages/AboutDept';
//import Header from './components/Header';
//import Student from './components/Student';
// import Footer from './components/Footer';
// import Student from './components/Student';

function App() {
  return (
    <BrowserRouter>
    {/* Navigation bar */}
    <nav>
      <Link to='/'>Home</Link>
      <Link to='/about'>About Us</Link>
      <Link to='/contact'>Contact Us</Link>
    </nav>
      {/* Main router */}
      <Routes>
        <Route path='/' element={<Home />} />
       
       
        {/* About Route page */}
          <Route path='/about' element={<About />} />
               <Route path='/aboutcollege' element={<AboutCollege />} />
               <Route path='/aboutdept' element={<AboutDept />} />



        <Route path='/contact' element={<Contact />}  />      
      </Routes>
    
    </BrowserRouter>
  );
}


export default App;
