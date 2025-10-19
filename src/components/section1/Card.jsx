import React from 'react'
import { ArrowRight } from 'lucide-react'

const Card = (props) => {
    const { content, idx } = props;
    const { img, intro, tag,colour } = content;

  return (
    <div    style={{ backgroundImage: `url(${img})` }}  className={`shrink-0  bg-cover bg-no-repeat rounded-4xl w-1/3 h-full bg-red-400 p-8 flex flex-col justify-between`}>
        <div >
           <span className='  px-5 py-2  text-2xl font-semibold rounded-full bg-white fit-content'>{idx+1}</span>
        </div>
        <div className='h-1/2 flex flex-col justify-between'>
            <div >
                <p className='text-lg w-[80%] text-white font-semibold'>{intro}</p>
            </div>
            <div className='flex justify-between'>
                 <button style={{backgroundColor: colour} } className=' px-6 py-2 rounded-full '>{tag}</button>
                 <button className='px-3 py-1  rounded-full bg-blue-500'><ArrowRight size={22} /></button>
            </div>
           
           
        </div>
        
        
    </div>
  )
}

export default Card