import React from 'react'
import Card from './card'
import Cardcontent from './Cardcontent'

const Right = (props) => {
  return (
    <div className='w-2/3 h-full flex p-5'>
      <Cardcontent data={props.data}/>
    </div>
  )
}

export default Right