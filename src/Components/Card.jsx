import React from 'react'

const Card = (props) => {
  return (
    <div>
         <a href={props.elem.url}>
              <div className='h-40 w-44 bg-white rounded-xl overflow-hidden '>
            <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
          </div>
          <h3 className='font-bold text-sm mt-2 line-clamp-1'>
      {props.elem.author}
    </h3>
          </a>
    </div>
  )
}

export default Card