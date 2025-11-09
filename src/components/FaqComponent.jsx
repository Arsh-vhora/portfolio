import React from 'react'
import {faqs} from "../constant/constant"
import FaqContent from "../components/FaqContent"

export default function FaqComponent() {
  return (
    <div>

      <div className='flex justify-center items-center '>
        <button className='border rounded-2xl text-4xl font-bold p-1 w-64 '>FAQs</button>
        
      </div>
      <div className='flex flex-col md:px-74 px-8 mt-4'>

        {faqs.map((fq, ind)=>(
          <FaqContent key={ind} faq={fq} /> // passing all data to faqContent
        ))}


      </div>

    </div>
  )
}
