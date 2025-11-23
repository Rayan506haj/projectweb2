
import './App.css';
import NavBar from './components/NavBar';
import Footer from './components/Footer';

import Branches from './pages/Branches';
import Contact from './pages/Contact';
import Events from './pages/Events';
import Home from './pages/Home';
import About from './pages/About';


import {BrowserRouter as Router , Routes , Route } from 'react-router-dom'; 


function App() {
 

  return (
    <div className='App'>
    
      <Router>
        <NavBar /> 
        <Routes>
          <Route path="/" excat Component={Home} />
          <Route path="/Branches" excat Component={Branches} />
          <Route path="/Events" excat Component={Events} />
          <Route path="/contact" excat Component={Contact} />
          <Route path="/about" excat Component={About} />
        </Routes>
        
        
        <Footer />
        </Router>     
    </div>
  );
}

export default App;
