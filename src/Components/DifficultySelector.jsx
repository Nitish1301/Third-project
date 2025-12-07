import React, { useState } from 'react'
import './DifficultySelector.css'
import TypingBox from './TypingBox'



const DifficultySelector = () => {
  const [difficultylevel,setDifficultylevel]= useState("")
  const handledifficultychange =(e)=>{
    setDifficultylevel(e.target.value)
  }
  return (
    <>
    <div className='difficulty-main'>
          
        <form>
            <i class="fa-solid fa-gear"></i>  
            <select name="level" id="level" onChange={handledifficultychange}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
                <option value="expert">Expert</option>
            </select >
        </form>
        
    </div>
   <TypingBox changes={difficultylevel} />
</>
  )
}

export default DifficultySelector