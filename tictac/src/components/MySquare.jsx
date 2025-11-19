 import { useState } from "react";
 
 export default function MySquare({position , noofclicks,setNoOfClicks,XArray,OArray,setXArray,setOArray}){
    let [clicked,setClicked] = useState(false);
    let [butstate,setButState] = useState(0)
    function whenClicked(){
        if(clicked==false){
        setButState(noofclicks);

        //Appending Values in X Array
        if (noofclicks%2==0){
            setXArray(previtems=>[...previtems,position])
        }
        //Appending Values in O Array
        else if(noofclicks%2!=0){
            setOArray(previtems=>[...previtems,position])
        }

        //updating noofclicks
        setNoOfClicks(noofclicks => noofclicks + 1  )
        //setting setClicked to true
        setClicked(true);
        }
        
    }
    return(
        <>
        <div>
            <button className="game-x-o" onClick={whenClicked} >{clicked ? (butstate%2==0  ? "X" : "O" ) : " "}</button>
            
        </div>
        </>
    )
}