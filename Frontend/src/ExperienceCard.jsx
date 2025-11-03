import {Detail} from "./Buttons.jsx";

function Card(props){
   return (
    <div>
        <img src={props.src}></img>
        <h3>{props.place}</h3>
        <p>{props.description}</p>
        <Detail />
    </div>
   )
}

export default Card;