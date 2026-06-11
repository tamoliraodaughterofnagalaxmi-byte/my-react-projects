import { useState } from "react"  //what the user is typing without it cannot update alive
function Count(){
    const [text,setText] = useState("")
    return(
        <div className="container">
        <h1 className="heading">Live Character Counter</h1>
        <h3 className="subheading">Type something</h3>
        <div className="box1">
         <textarea placeholder="Start typing"  className="typing" value={text} onChange={(e) => setText(e.target.value)}/> 
           </div>
        <div className="display">
          <p>Charcter Count:{text.length}</p>
        </div>
        </div>
    )
}
export default Count