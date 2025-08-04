import type React from "react";
import { useState } from "react";

type Props = {
    handleAddItem: (item : string) => void
}

function AddToDo ({handleAddItem}: Props){

    const [input, setInput] = useState<string>("");

    const handleClick = (e : React.MouseEvent<HTMLButtonElement> ) => {
        // console.log("clicked", e)
        e.preventDefault()
        // console.log(input)
        setInput("")
        if(input.trim() === "") return;
        handleAddItem(input)
    }
  
   
     return (
        <div>
            <input type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn" onClick={handleClick} >Add</button>
        </div>
    )
   
}

export default AddToDo;