import React from 'react'
import  '../styles/Home.css'
import logo from '../assets/logo.jpg'


const Home = () => {
    return (
        <div>

          <div className='left'> <img src={logo}/></div> 
          <div className='right'>
            <p className='title'>Welcome to Veranda website!</p>   
            <p> your destination to choose the event you like to attend according to your mood</p>
            </div>
        </div>
    );
}
 
export default Home;