import React from 'react'
import schoolpic from "../assets/schoopic.jpg"
import doctor from "../assets/doctorwithstudent.webp"
import patient1 from "../assets/patient1.png"


const healthcare = () => {
  return (
    <div>
         {/* admission open  */}
            
            <div className='flex justify-center gap-50 mt-5 mb-5'>
                <div className='w-80 mt-10'>
            
            <div className='flex'>
                <div><hr className='w-20 text-blue-950 mt-3 ' /></div>
                <div><h1 className='text-blue-950 text-lg ml-2'>Academic Session 2025-2026</h1></div>
            </div>
            
            
            <div className='text-6xl text-blue-950 font-extrabold italic '>
                <h1>Healthcare Services</h1>
            </div>
            
            <div className='text-lg text-blue-950  mt-3'>
                <h1>The Trust School launched its Students Healthcare Program in 2008 to promote its noble mission of quality education cum quality health.</h1>
            </div>
            
                </div>
            
                <div className=''>
            <img src={doctor} className='w-180 h-100' alt="" />
                </div>
            </div>
            {/* admission open  */}

<div className='flex justify-center mb-10'>
<div className='pl-20 pr-20 text-2xl  font-serif '>
  <h1 className='w-320'>A dedicated team of experienced medical professionals led by a professionally qualified School Medical Officer (SMO) caters to students’ physical, mental health and well being.</h1>
</div>
</div>


<div className='flex justify-center text-lg '>
    <ul className='list-disc'>
        <li className='w-320 mt-1'>Continuous comprehensive medical checkup of all students. (Eyesight Screening, Vaccinations, Blood group Detection, Complete Blood Tests, BMI and Bone Screening Test Camps for parents, students and staff members).</li>
        <li className='w-320 mt-1'>Certified First Aid Trainings for staff and students.</li>
        <li className='w-320 mt-1'>Counselling for students and parents on personal hygiene, diet plans etc.</li>
        <li className='w-320 mt-1'>Lectures and circulars on signs, symptoms and prevention of Communicable and Seasonal Diseases to raise awareness amongst students and parents.</li>
        <li className='w-320 mt-1'>Arranging healthy baby competitions for children in junior classes and their parents to inculcate a sense of healthy eating and habits.
</li>
<li className='w-320 mt-1'>Organising speech competitions on topics related to health and well being (healthy body – healthy mind, ill effects of carbonated drinks, benefits of daily exercise).</li>
<li className='w-320 mt-1'>Raising awareness on water borne diseases, air pollution and its harmful effects.</li>
<li className='w-320 mt-1'  >Celebrating World Water Day, Dental Health Day etc.</li>
    </ul>
</div>

<div className=' mt-5 mb-5 flex justify-center mr-200 '>
    <img src={patient1} className='w-130' alt="" />
</div>

<div className='flex justify-center mr-120 mt-10 font-serif text-xl'>
    <h1>Annual Medical checkup of all the campuses and maintenance of Medical Checkup Record Targets.</h1>
</div>


<div className='flex justify-center text-lg mb-10'>
    <ul className='list-disc'>
        <li className='w-320 mt-1'>Advising individual students and their parents about personal hygiene, diet plan and social counseling etc.</li>
        <li className='w-320 mt-1'>Implementation of PHM (Personal Hygiene Monitor) and awarding PHM cards and prizes</li>
        <li className='w-320 mt-1'>Lectures and circulars on signs, symptoms and prevention of Communicable and Seasonal Diseases to promote awareness amongst students and parents</li>
        <li className='w-320 mt-1'>Arranging Baby Health Competition for playgroup, nursery and prep classes and awarding prizes to the Baby Health Competition winners. Also distribution of prize for Mothers for their commendable efforts for ‘Babies Health’</li>
        <li className='w-320 mt-1'>Organizing speech competition on health topics such as Healthy Body Healthy Mind, Benefits of Morning Walk and Sports, Calcium Robbers (harmful effects of cola drinks), Benefits of vitamins and minerals, Pollution of Drinking Water and Water Born Diseases etc.</li>
        <li className='w-320 mt-1'>Celebrating World Water Day, Dental Health Care etc.</li>
        <li className='w-320 mt-1'>Hepatitis Screening and vaccination program</li>
        <li className='w-320 mt-1'>Blood Group Detection program</li>
        <li className='w-320 mt-1'>Eyesight Screening program</li>
        <li className='w-320 mt-1'>Blood Sugar, Cholesterol, Triglycerides, BMI Test Camps for parents</li>
        <li className='w-320 mt-1'>Bone Screening Camps for students’ mothers</li>
        <li className='w-320 mt-1'>Calcium Robbers Awareness Workshops for male and female teacher and TEDDS other employees</li>

    </ul>
</div>



    </div>
  )
}

export default healthcare
