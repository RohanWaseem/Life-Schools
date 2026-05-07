import React from 'react'
import schoolpic from "../assets/schoopic.jpg"
import teachertraining from "../assets/teachers.jpg"

const teachertrainingprogram = () => {
  return (
    <div>
      
      {/* admission open  */}
      
      <div className='flex justify-center gap-30 mt-5 mb-5'>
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
      </div>
      {/* admission open  */}

<div className='flex justify-center mb-10'>
<div className='pl-20 pr-20 text-xl text-blue-950 font-bold '>
  <h1 className='w-320'>The professional development programs to be devised / implemented by The Trust School Learning Centre for Teachers will be professionally sound and customized to effective teaching at elementary, Secondary and Higher secondary level of teaching to be undertaken by highly skilled and experienced experts in Education.</h1>
</div>
</div>



<div className='flex justify-center '>
  <h1 className='w-320'>Supporting National endeavor in enhancing professional skills development of teachers through Degree Courses and certificates in education to meet indigenous requirement of The Trust School, Lahore and Pakistan.</h1>
</div>

<div className='text-xl font-bold flex justify-center mr-260 mt-5'>
  <h1>The program objectives are:</h1>
</div>

<div className=' flex justify-center mb-10'>
  <ul className='list-disc'>
    <li className='w-320 mt-5'>To enhance the professional skills of selected Teacher Educators i.e. master teacher trainers in the teaching of Mathematics, Science, English as a Second Language & other subjects, ICT and leadership for managing change.</li>
    <li className='w-320 mt-2'>Professional development of all the teachers on the roll of ‘The Trust Schools’ as well as the future inductees in The Trust School.</li>
    <li className='w-320 mt-2'>Provisioning of affordable teacher Training Program for the serving teachers in other institutions in and around Lahore, Punjab and Pakistan as well as the prospective teachers.</li>
    <li className='w-320 mt-2'>Introduction of Master, Bachelor and Honors Degree Courses, MMOT (Montessori Method of Teaching) and other Certificates / Diploma Courses relevant to Elementary, Secondary and Higher Secondary School Teaching.</li>
  </ul>
</div>



    </div>
  )
}

export default teachertrainingprogram
