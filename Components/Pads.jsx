
import './Main.css';


export default function Pads(props) {

    console.log(props.on)

 
  

       return (
                <button style={{ backgroundColor: props.color  }} className={props.on ? "on" : ""}>
                </button>
       )

    
    }