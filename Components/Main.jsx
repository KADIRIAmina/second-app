
import react from 'react';
import Header from './Header';
import Footer from './Footer';

import './Main.css';
import Pads from './Pads.jsx';
import pads from './pads.js';


export default function Main() {
    const [padStates, setPadStates] = react.useState(pads);
    
  

     

        const buttonElement = padStates.map((pad) => (
    
            <Pads on={pad.on} color={pad.color} key={pad.id}  />
            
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

