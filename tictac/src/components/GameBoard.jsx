 import MySquare from "./MySquare"
 import { useState , useEffect} from "react"
 
 export default function GameBoard(){
        let [result,setresult] = useState("NoWinner")     
        let [noofclicks,setNoOfClicks] = useState(0)
        let [xarray,setXArray] = useState([]);
        let [oarray,setOArray] = useState([]);
        let winningarraay = [
            [1,2,3],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[3,5,7]
        ]

        function findWinner(){
            let xx = winningarraay.some(
                subarray => subarray.every(el=>xarray.includes(el))
            )
            let yy = winningarraay.some(
                subarray => subarray.every(el=>oarray.includes(el))
            )
            if(xx){
                setresult("X")
            } 
            if(yy){
                setresult("O")
            }

        }
        useEffect(()=>{findWinner()},[xarray,oarray]);


    return (
        <>
        <h3>Player {noofclicks%2==0 ? "X" : "O"}</h3>
      <div className="game-board">
      <MySquare position={1} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray}/>
      <MySquare position={2} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      <MySquare position={3} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      </div>
      <div className="game-board">
      <MySquare position={4} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      <MySquare position={5} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      <MySquare position={6} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      </div>
      <div className="game-board">
      <MySquare position={7} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      <MySquare position={8} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      <MySquare position={9} noofclicks={noofclicks} setNoOfClicks={setNoOfClicks} XArray={xarray} OArray={oarray} setXArray={setXArray} setOArray={setOArray} />
      </div>

      <div>
        <h3>
        Game Result : {result}
        </h3>
        
        
      </div>
      
        </>
    )
}