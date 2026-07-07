
import react from 'react';
import Header from './Header';
import Footer from './Footer';

import './Main.css';
import Pads from './Pads.jsx';
import pads from './pads.js';


export default function Main() {
    const [padStates, setPadStates] = react.useState(pads);
    function toggle(id){
      setPadStates (prevPads => prevPads.map( item => {
        return item.id === id ? {...item, on: !item.on} : item
      }
       
    ))
    }
    
  

     

        const buttonElement = padStates.map((pad) => (
    
            <Pads key={pad.id} id={pad.id} on={pad.on} color={pad.color} toggle={toggle}  />
            
        ))
    

     

  return (
    <>
    <Header />
    <div className="pads-container">
      {buttonElement}
    </div>
    <Footer />
    </>
  );
}

