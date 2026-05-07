import React from 'react'
import Frontpage from './Components/frontpage'
import Admission from './Components/admission'

import book from "./assets/book.png"
import handshake from "./assets/handshake.png"
import phone from "./assets/phone.png"
import email from "./assets/email.png"
import instagram from "./assets/instagram.png"
import youtube from "./assets/youtube.png"
import Teachertrainingprogram from './Components/teachertrainingprogram'
import Healthcare from './Components/healthcare'
// import Visionandmission from './Components/visionandmission'
import Achievement from './Components/Achievement'



const App = () => {
  return (
    <div>

{/* navbar  */}
<div>
            {/* navbar */}
            <div>
      
      <div className='flex justify-between pt-5 pl-5 pr-5'>
          <div></div>
      
      
      
      {/* right side  */}
          <div className='flex gap-10'>
      
      {/* admission open  */}
              <div className='flex bg-blue-950 justify-center items-center rounded-2xl pl-3 pr-3 text-xl pt-1 pb-1'>
      <div className='w-8  h-8'><img src={book} alt="" /></div>
      <div className='text-white font-bold'><h1>ADMISSIONS OPEN</h1></div>
              </div>
      {/* donate now  */}
      
       <div className='flex bg-blue-950 rounded-2xl justify-center items-center pl-3 pr-3 text-xl pt-1 pb-1'>
      <div className='w-8  h-8'><img src={handshake} alt="" /></div>
      <div className='text-white font-bold'><h1>DONATE NOW</h1></div>
              </div>
      
      
      {/* Head office & Number  */}
      
      <div className='flex'>
          <div className='w-8 h-8 pt-2'>
              <img src={phone} alt="" />
          </div>
          <div className='pl-2'>
              <div className='text-gray-600 h-4 italic'><h1>Head Office</h1></div>
              <div className='text-blue-900 font-black italic text-xl '><h1>0300-4070758</h1></div>
          </div>
      </div>
      
      
      {/* email  */}
      <div className='flex '>
      <div><img className='w-8 h-10 pt-2' src={email} alt="" /></div>
      <div className='pl-2'>
          <div className='text-gray-600 h-4 italic'><h1>Email</h1></div>
          <div><h1 className='text-blue-900 font-black italic text-xl'>lifeschool963@gmail.com</h1></div>
      </div>
      </div>
      
      
      
          </div>
      </div>
      
      {/* line  */}
      <div className='pt-5 pl-5 pr-5 '>
      <hr className='font-bold' />
      </div>
      </div>
      
            {/*second  navbar */}
      
            <div className='flex justify-between mt-5'>
      
              {/* left side  */}
              <div>
      
              </div>
      
              {/* right side */}
              <div className='flex gap-5 text-blue-900 font-bold text-lg  pl-5 pr-5'>
      
      <div className='hover:text-red-700'>
          <h1>Home</h1>
      </div>
      
      <div className='hover:text-red-700'>
          <h1>About</h1>
      </div>
      
      <div className='hover:text-red-600'>
          <h1>Admissions</h1>
      </div>
      
      <div className='hover:text-red-600'>
          <h1>Achievements</h1>
      </div>
      
      <div className='hover:text-red-600'>
          <h1>Campuses</h1>
      </div>
      
      <div className='hover:text-red-600'>
          <h1>News</h1>
      </div>
      
      <div className='hover:text-red-600'>
          <h1>Contact</h1>
      </div>
      
      
      <div className='flex gap-3'>
      
      <div className='font-bold'>
      <h1>f</h1>
      </div>
      
      <div>
      <h1>in</h1>
      </div>
      
      <div className='w-4 h-4 pt-1.5'>
      <img src={instagram} alt="" />
      </div>
      
      <div className='w-5 h-5 pt-2'>
      <img src={youtube} alt="" />
      </div>
      
      </div>
      
              </div>
      
            </div>
      
            {/*second  navbar */}

</div>
{/* navbar  */}


{/* <Frontpage/> */}
{/* <Admission/> */}

{/* <Teachertrainingprogram/> */}
<Healthcare/>
{/* <Visionandmission/> */}
{/* <Achievement/> */}







{/* footer  */}
      <div className='h-100 bg-blue-950 flex text-white gap-15'>

  {/* head office  */}

  <div className='w-80 '>

    <div><h1 className='text-xl font-bold'>Head Office</h1></div>

    <div><h1>Life School</h1></div>

    <div>
<h1>The Life School is a non-profit and non-commercial welfare trust formed in 2012 and ots sole purpose is to provide 

  quality education to the underprivileged children of Pakistan
</h1>
    </div>


    <div>
      042-35184900
    </div>

    <div>
      info@thelifeschool.edu.pk
    </div>

    <div>
      lifeschool.edu.pk
    </div>

  </div>


{/* Our Website  */}

<div>

<div className='text-xl font-bold'>Our Website</div>

<div>Important Links</div>

<div>Admissions</div>

<div>Alumni</div>

<div>Donation</div>

<div>Contact</div>


</div>


{/* Have a Query  */}

<div>

  <div>Have a Query</div>

  <div>Let's Talk</div>

  <div>
    <div><img src="" alt="" /></div>
    <div>Amir Town: 042-9632784</div>
    
  </div>

  <div>
    <div><img src="" alt="" /></div>
    <div>Thokar Niaz Baig: 042-9632784</div>
    
  </div>


  <div>
    <div><img src="" alt="" /></div>
    <div>Thokar Niaz Baig: 042-9632784</div>
    
  </div>


  <div>
    <div><img src="" alt="" /></div>
    <div>Thokar Niaz Baig: 042-9632784</div>
    
  </div>


  <div>
    <div><img src="" alt="" /></div>
    <div>Thokar Niaz Baig: 042-9632784</div>
    
  </div>







</div>



{/* Social Links  */}

<div>


  <div>Social Links</div>

  <div>
    Follow Us
  </div>


  <div>We are available on Social Media to help you</div>


  <div className='flex gap-4 '>

    <div className='w-10 h-10 bg-white rounded-full'><h1 className='w-10 h-10 text-blue-950 font-extrabold text-3xl flex justify-center items-center'>f</h1></div>
    <div className='w-10 h-10 bg-white rounded-full'><h1 className='w-10 h-10 text-blue-950 font-extrabold text-3xl flex justify-center items-center'>in</h1></div>

    <div><img src="" alt="" /></div>
    <div><img src="" alt="" /></div>
    <div><img src="" alt="" /></div>


  </div>
</div>





</div>
{/* footer  */}

      
    </div>
  )
}

export default App
