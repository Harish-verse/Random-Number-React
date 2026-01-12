import { useState } from "react"
import "../style.css"
function RandomNumber(){
    const [Number,setNumber] = useState(null)

    const generatenumber = () =>{
        const random = Math.floor(Math.random()*100)+1
        setNumber(random)
    }
    return(
       <div className="container">
      <h2>Random Number Generator</h2>

      {Number === null ? (
        <p className="placeholder">No number generated yet</p>
      ) : (
        <p className="number">Generated Number:{Number}</p>
      )}

      <button onClick={generatenumber}>Generate Random Number</button>
    </div>
  )
}
   


export default RandomNumber