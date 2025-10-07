import React, { useState } from 'react'
import { useEffect } from 'react'

const Answers = ({item, index, totalResult}) => {

    const [heading, setHeading] = useState(false)
    const [answer, setAnswer] = useState(item)

    useEffect(() => {
        console.log(item)
        if(checkHeading(item)) {
            setHeading(true)
            setAnswer(removeStars(item))
        }
    }, [])

    // function to check if the item is a heading
    const checkHeading = (str) => {
        return /^(\*)(\*)(.*)\*$/.test(str)
    }

    //function to remove the stars from the item
    const removeStars = (str) => {
        return str.replace(/^(\*)(\*)|(\*)$/g, '')
    }

    
  return (
    <div>
    {
        index==0 && totalResult>1?<span className=' text-3xl'>{answer}</span>:
        heading ? <span className='text-2xl text-white font-bold pt-2'>{answer}</span> 
        : <span className=' pl-6 text-zinc-400'>{answer}</span>
    }
    </div>
  )
}

export default Answers
