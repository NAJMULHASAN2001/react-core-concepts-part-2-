import { useState } from "react"

export default function Batsman(){
    const[runs, setRuns] =useState(0)

    const handleSingles =()=>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }
    const handleFour =()=>{
        const updatedRuns = runs +4;
        setRuns(updatedRuns)
    }
    const handleSix =()=>{
        const updatedRuns = runs +6;
        setRuns(updatedRuns);
    }
    return(
        <div>
            {
                runs>50 && <p>Your Score : 50</p>
            }
            <h3>Player: BD Batsman</h3>
            <h1>score:{runs}</h1>
            <button onClick={handleSingles}>singles</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}