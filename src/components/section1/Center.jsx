import React from 'react'
import Left from './left'
import Right from './Right'

const Center = (props) => {
  return (
    <div className='w-full h-[90vh] gap-10  py-5 px-20 flex'>
      <Left/>
      <Right data={props.data}/>
      
    </div>
  )
}

export default Center