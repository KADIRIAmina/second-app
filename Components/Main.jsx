
import react from 'react';
import Header from './Header';
import Footer from './Footer';

import './Main.css';
import Pads from './Pads.jsx';
import pads from './pads.js';


export default function Main() {
    const [padStates, setPadStates] = react.useState(pads);
    
  

     

        const buttonElement = padStates.map((pad) => (
    
            <Pads key={pad.id} on={pad.on} color={pad.color}   />
            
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

