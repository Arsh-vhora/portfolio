import React from 'react'
import Hero from "./Hero"
import Project from "./Project"
import TrustedBy from "./TrustedBy"
import WorkExperiance from './WorkExperiance'
// import Team from '../components/Team'
import Animation from './Animatins'
import FaqComponent from "../components/FaqComponent"
import { BackgroundGradientAnimation } from './BackgroundGradientAnimation'
 
export default function Landing() {
  return (
   
    <div>

    <div>
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]">
         
          </div>
         
          </div>

    </div>
   
   <Hero/>
  <WorkExperiance />
   <TrustedBy/>
   <Project/>
   <Animation/>
   <FaqComponent/>
   <div className='my-12 px-2 md:px-0'>
    
  <BackgroundGradientAnimation />
   </div>

    {/* <Team/> */}
   

   
    </ div>
  )
}