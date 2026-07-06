 
import './Main.css';
import React from "react"

export default function Pads(props) {

   const [on,setOn]= React.useState(props.on)
   function toggle(){
      setOn(prevOn => !prevOn)

   }

 
  

   return (
                <button style={{ backgroundColor: props.color  }} 
                className={on ? "on" : ""}
                onClick={toggle}
                >
                </button>
   )

    
}