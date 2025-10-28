import { motion } from 'framer-motion'
import React from 'react'

const Header = ({title}) => {
    return (
        <div className="px-[30px] py-10 h-[150px] relative overflow-hidden  w-full">
            <motion.h4
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.6, ease: 'easeOut', type: 'spring', delay: 0.3 }}
                className='font-medium inset-0 flex items-center justify-center text-3xl lg:text-5xl tracking-tight absolute text-white  z-30 text-center text-balance'>{title}</motion.h4>
            {/* <div
                style={{
                    background: 'radial-gradient(circle at center, #101010 30%, transparent 100%)',
                }}
                className=" h-full w-[100%] right-0 top-0 z-20 absolute"></div> */}
            {/* <div className="absolute h-[30%] w-full bg-gradient-to-b from-[#101010] via-transparent to-transparent top-0 left-1/2 -translate-x-1/2 z-20"></div> */}
            {/* <div className="absolute right-0 w-[100%] h-full top-0 z-10 opacity-50  ">
              
            </div> */}
        </div>
    )
}

export default Header