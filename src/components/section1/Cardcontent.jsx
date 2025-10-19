import React from 'react'
import Card from './card'

const Cardcontent = (props) => {
   
  return (
    
    <div id="right" className='overflow-x-auto w-full h-full flex flex-nowrap rounded-4xl gap-5 '>
        {props.data.map((info,idx)=>(
            <Card  key={idx} content={info} idx={idx}/>
            
        ))}
        
        
        
    </div>
    
  )
}

export default Cardcontent