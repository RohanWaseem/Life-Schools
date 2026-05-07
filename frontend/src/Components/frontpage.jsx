import React from 'react'
import book from "../assets/book.png"
import handshake from "../assets/handshake.png"
import phone from "../assets/phone.png"
import email from "../assets/email.png"
import instagram from "../assets/instagram.png"
import youtube from "../assets/youtube.png"
import professor from "../assets/professor.webp"
import school from "../assets/schools.png"
import anniversery from "../assets/25anniversary.jpg"
import location from  "../assets/location.png"


const frontpage = () => {
  return (
    <div className='mb-10'>
      



{/* ceo message  */}


<div className='mt-5 ml-40 flex'>
    {/* left side  */}
    <div className='w-120 mt-15'>

<div className='flex h-5'>
    <div className=' w-15 text-blue-950 mt-3'>
         <hr />
    </div>
    <div className='text-blue-950 font-bold ml-2'>The Life School</div>
</div>

<br />
<div className='text-6xl text-blue-950 font-bold w-100'>
    <h1>CEO's Message</h1>
 
</div>

<div className='mt-5 w-108  text-lg'>
   <h1>The cherished goal of nation building through human resource development cannot be achieved without providing quality education to the teeming millions of deprived but talented children in Pakistan.</h1> 

</div>


<div className='w-55 mt-5 text-lg font-bold'>
    <h1>Mr. Amjad Mughal <br />
CEO & General Secretary
(TEDDS)</h1>
</div>

    </div>
    {/* right side  */}
    <div className='border-5 border-blue-950'>
<img src={professor} alt="" />
    </div>
</div>



{/* ceo message  */}



{/* purpose built , health care , teachers traing  */}

<div className='flex mt-10'>

    <div className='ml-40 mt-10 w-120'>
      <div className='flex '>

        <div className=' h-15 w-15  bg-blue-950 rounded-4xl mt-3'>
          <img src={school} alt="" />
        </div>

        <div className='text-4xl font-black '>
            <h1>Purpose-built Campuses</h1>
        </div>
      </div>

      <div className='w-105 mt-2 text-lg font-medium'>
        <h1>Purpose-built campuses and spacious buildings enable us to plan and incorporate all the facilities and resources necessary for a high quality school.</h1>
      </div>


      <div className='flex text-blue-950 font-bold mt-2'>
        <div>Find Out More</div>
        <div className='w-50 mt-5 ml-2'><hr /></div>
      </div>



    </div>

   <div className=' mt-10 w-120'>
      <div className='flex '>

        <div className=' h-15 w-15  bg-blue-950 rounded-4xl mt-3'>
          <img src={school} alt="" />
        </div>

        <div className='text-4xl font-black '>
            <h1 className='mt-5'>
Healthcare Services</h1>
        </div>
      </div>

      <div className='w-105 mt-2 text-lg'>
        <h1>Students’ Healthcare Program launched in 2008 to promote our noble mission of quality education cum quality health through its expanding chains.</h1>
      </div>


      <div className='flex text-blue-950 font-bold mt-2'>
        <div>Find Out More</div>
        <div className='w-50 mt-5 ml-2'><hr /></div>
      </div>



    </div>

       <div className=' mt-10 w-120'>
      <div className='flex '>

        <div className=' h-15 w-15  bg-blue-950 rounded-4xl mt-3'>
          <img src={school} alt="" />
        </div>

        <div className='text-4xl font-black  mt-5'>
            <h1>Teachers' Training</h1>
        </div>
      </div>

      <div className='w-105 mt-2 text-lg'>
        <h1>TEDDS’ main focus is to increase skilled and high performing teacher trainers to promote quality education and support skills development.</h1>
      </div>


     <div className='flex text-blue-950 font-bold mt-2'>
        <div>Find Out More</div>
        <div className='w-50 mt-5 ml-2'><hr /></div>
      </div>



    </div>

</div>




{/* purpose built , health care , teachers traing  */}




<div className='flex justify-between ml-40 mt-15'>

    <div className='pt-20 w-150 h-70'>
<img src={anniversery} alt="" />
    </div>

   <div className='w-150 mt-10'>

<div className='flex'>
    <div className='w-20 mt-3.5 text-blue-950 '><hr /></div>
    <div className='text-xl font-bold ml-3'><h1>GROWING WITH A MISSION</h1></div>
</div>


<div className='text-7xl font-bold  text-blue-950 w-100 '>
    <h1>35 Years Of The Trust School</h1>
</div>


<div className='w-105 text-lg mt-3'>
    <h1>We at The Trust School wish to pass on our sincerest gratitude to Parents, Teachers and Staff for their unwavering support as we celebrate our 35th year anniversary.</h1>
</div>



<div className='w-105 text-lg mt-3'>
    <h1>At the point when our school was established in 1990, we could barely anticipate that our development should transform into an institution with a staff of 600+ teachers inside 35 years. We were unable to have reached this far without the support of Parents and the determination of each individual who is a part of the team.</h1>
</div>

<div className='  text-white font-bold  flex  mt-5 '>
    <h1 className='bg-blue-950 text-2xl pt-1 pb-1 rounded-xl pl-5 pr-5'>About The Life School</h1>
</div>


    </div>


</div>




{/* brain of lahore  */}


<div className='flex justify-between ml-40 mt-15'>

    <div className='pt-20 w-150 h-70'>
{/* <img src={anniverser} alt="" /> */}
    </div>

   <div className='w-150 mt-10'>

<div className='flex'>
    <div className='w-20 mt-3.5 text-blue-950 '><hr /></div>
    <div className='text-xl font-bold ml-3'><h1>INTER SCHOOL COMPETITION</h1></div>
</div>


<div className='text-7xl font-bold  text-blue-950 w-100 '>
    <h1>Brain Of Lahore</h1>
</div>


<div className='w-105 text-lg mt-3'>
    <h1>Brain of Lahore is a comprehensive quiz competition held annually to promote and flourish love for learning.</h1>
</div>



<div className='w-105 text-lg mt-3'>
    <h1>The Life School pursued a noble mission of quality education and took an initiative for introducing Brain of Lahore, an inter school competition as a pilot project in 2006.</h1>
</div>

<div className='  text-white font-bold  flex  mt-5 '>
    <h1 className='bg-blue-950 text-2xl pt-1 pb-1 rounded-xl pl-5 pr-5'>Register for BOL 2025</h1>
</div>


    </div>


</div>


{/* qualified and professional treachers  */}

<div className='bg-sky-400 rounded-tr-[180px]   h-220 mt-20 '>


<div className='flex gap-15 justify-center relative'>
  <div>
    <img src={anniversery} className='w-180 h-220 z-50' alt="" />
  </div>

  <div className='mt-15'>
       <div className='w-150 mt-10'>

<div className='flex'>
    <div className='w-20 mt-3.5 text-blue-950 '><hr /></div>
    <div className='text-xl text-blue-950 font-bold ml-3'><h1>WHY CHOOSE US</h1></div>
</div>


<div className='text-7xl font-black  text-blue-950 w-100 mt-5 '>
    <h1>Qualified & Professional Teachers</h1>
</div>


<div className='w-105 text-lg mt-3 text-blue-950'>
    <h1>Bring to the table win-win results to ensure your kid's domination. At the end of the day, going forward, a new normal that has evolved from generation.</h1>
</div>






    </div>
  </div>

</div>

<div className='flex justify-center'>
<div className='bg-blue-950 h-40 absolute  w-270 top-750 pl-10 pr-10   z-300 '>

<div  className='flex gap-43'>


<div className='text-4xl text-center   text-white font-black  mt-5'>
  <h1>10</h1>
  <h1 className='text-xl mt-3'>Board Exam Result</h1>

</div>



<div className='text-4xl   text-white font-black text-center  mt-5'>
  <h1>35</h1>
  <h1 className='text-xl mt-3'>Years Of Experience</h1>


</div>

<div className='text-4xl  text-white font-black text-center  mt-5'>
  <h1>10,000</h1>
  <h1 className='text-xl mt-3'>Students Educated</h1>
</div>

<div className='text-4xl  text-white font-black  mt-5 text-center'>
  <div>
  <h1>600</h1></div>
  <div>
  <h1 className='text-xl mt-3'>Dedicated Teachers</h1></div>
</div>

</div>







</div>
</div>



</div>



{/* Our Schools  */}


<div className='mt-10 flex justify-center gap-10 ml-15 mr-15'>

{/* left side  */}
  <div className='w-140'>


<div className='flex'>
  <div className='w-20 mt-3 '>
  <hr /></div>
  <div className='ml-4 text-xl'>SPEAK TO US</div>
</div>


<div className='text-7xl text-blue-950  font-black'>
  <h1>Our Schools</h1>
</div>

<div className='mt-2 text-blue-950 text-lg'>
  <h1>Come and visit our schools or simply send us an email anytime you want. We are open to all suggestions from all parents, old or new.</h1>
</div>


{/* compus 1 & 2 */}

<div className='mt-5 flex gap-10'>

{/* campus 1  */}
<div className='flex'
>

<div className='pt-2'>
  <div className='bg-blue-950 rounded-full '><img src={location} className='w-12 h-12' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Iqbal Campus</div>

<div className='mt-2'>near Razzaq Colony Lahore Cantt,
</div>

<div className='font-bold text-lg  italic'>0300-4070758</div>

</div>

</div>


{/* campus 2  */}

<div className='flex'
>

<div className='pt-2'>
  <div className='bg-blue-950 rounded-full '><img src={location} className='w-12 h-12' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Quaid-e-Azam Campus</div>

<div className='mt-2'>
Ghaziabad Main Bazaar No 2 Lahore Cantt.</div>

<div className='font-bold text-lg  italic'>0321-4099886</div>

</div>

</div>


</div>


{/* compus 3 & 4 */}

<div className='mt-10 flex gap-10'>

{/* campus 1  */}
<div className='flex'
>

<div className='pt-2'>
  <div className='bg-blue-950 rounded-full '><img src={location} className='w-12 h-12' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Kids Campus</div>

<div className='mt-2'>Tajpura Scheme Nazamabad lahore Cantt.</div>

<div className='font-bold text-lg  italic'>0321-4099886</div>

</div>

</div>


{/* campus 2  */}

{/* <div className='flex'
>

<div className='pt-2'>
  <div className='bg-blue-950 rounded-full '><img src={location} className='w-12 h-12' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Aamir Town Campus</div>

<div className='mt-2'>near Taj Bagh Bridge,
Aamir Town,
Harbanspura, LHR</div>

<div className='font-bold text-lg  italic'>042-37161204</div>

</div>

</div> */}


</div>



{/* compus 5 */}

<div className='mt-10 flex gap-10'>

{/* campus 5  */}
{/* <div className='flex'
>

<div className='pt-2'>
  <div className='bg-blue-950 rounded-full '><img src={location} className='w-12 h-12' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Aamir Town Campus</div>

<div className='mt-2'>near Taj Bagh Bridge,
Aamir Town,
Harbanspura, LHR</div>

<div className='font-bold text-lg  italic'>042-37161204</div>

</div>

</div> */}






</div>


{/* Email & Head office  */}

<div className='mt-10 flex gap-10'>

{/* Email */}
<div className='flex'
>

<div className='pt-2'>
  <div className='bg-sky-400 w-10 h-10 flex justify-center items-center rounded-full '><img src={email} className='w-8 h-8' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Email Us</div>

<div className='mt-2'>info@thetrustschool.edu.pk
</div>



</div>

</div>


{/* Head office  */}

<div className='flex'
>

<div className='pt-2'>
  <div className='bg-sky-400 w-10 h-10 flex justify-center items-center rounded-full '><img src={phone} className='w-8 h-8' alt="" /></div>
</div>

<div className='w-50'>
  <div className='text-3xl font-sans ml-2'>Head Office</div>


<div className='ml-2 text-lg  '>0321-4070758</div>

</div>

</div>


</div>



  </div>

{/* right side  */}
  <div className='w-180 bg-gray-100  pl-10 pt-10 h-180 mt-20'>

<div className=''>
  <h1 className='text-4xl font-bold text-blue-950 ' >Request a Call Back</h1>
</div>

<div className='mt-3 w-140'>
  <h1>If you’d like to talk to our consulting team, contact us via the form and we’ll get back to you shortly.</h1>
</div>

<div className='mt-5'>
  <input type="text" className='border h-10 w-140 rounded-full pl-5 text-lg' placeholder='Your Name' />
</div>


<div className='mt-8'>
  <input type="text" className='border h-10 w-140 rounded-full pl-5 text-lg' placeholder='Phone Number' />
</div>

<div className='mt-8'>
  <input type="text" className='border h-10 w-140 rounded-full pl-5 text-lg' placeholder='Email Address' />
</div>


<div className='mt-8  '>
  <select name="" id="" className='border h-10 w-140 rounded-full pl-5 text-lg '>
    <option value="" className='hidden text-gray-300' >What you like to discuss?</option>
    <option value="general">General</option>
    <option value="feestructure">Fee Structure</option>
    <option value="feedback">Feedback</option>
    <option value="donation">Donation</option>
    <option value="other">Other</option>
  </select>
</div>

<div className='mt-8'>
<textarea name="" placeholder='How can we help you?'  className='border  w-140 rounded-xl h-30 pl-5 text-lg ' id=""></textarea>
</div>


<div className='mt-5'>
  <h1 className='flex justify-center items-center h-10 bg-blue-950 w-60 rounded-full text-white text-xl'>Submit Your Request</h1>
</div>

  </div>



</div>






    </div>
  )
}

export default frontpage
