import React from 'react'
import Academic from '../Components/Academic'
import teachertraining from "../assets/teachers.jpg"
import Publication from '../Components/Publication'
import DistinguishedAchivement from "../Components/DistinguishedAchivement"


const Achievement = () => {
  return (
    <div>
      
   {/* admission open  */}
    {/* <div className='flex justify-center gap-30 mt-5 mb-5'>
          <div className='w-80 mt-10'>
      
      <div className='flex'>
          <div><hr className='w-20 text-blue-950 mt-3 ' /></div>
          <div><h1 className='text-blue-950 text-lg ml-2'>Academic Session 2025-2026</h1></div>
      </div>
      
      
      <div className='text-6xl text-blue-950 font-extrabold italic '>
          <h1>Teacher Training Program</h1>
      </div>
      
      <div className='text-lg text-blue-950  mt-3'>
          <h1>The Trust School's main focus is to increase the base of skilled, high performing teacher trainers in Pakistan, to promote quality education.</h1>
      </div>
      
          </div>
      
          <div className=''>
      <img src={teachertraining} className='w-180 h-100' alt="" />
          </div>
      </div> */}
      {/* admission open  */}


<Academic/>
<Publication/>
<DistinguishedAchivement/>

      



    </div>
  )
}

export default Achievement
