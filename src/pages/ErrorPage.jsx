import React from 'react';
import Animation from '../components/Animation';
import { Flip, Slide } from 'react-awesome-reveal';


const ErrorPage = () => {

  return (
    <>
     <div className='bg-purple-500 py-5'>
      <div className='grid py-20 grid-cols-2 w-[50%] mx-auto bg-red-200 rounded-full'>

        <div className=''>
          <Animation />
        </div>
        <div className='text-center italic my-auto bottom-7 mx-auto mr-20 w-2/3' >
         <Flip>
         <h1 className='text-lg md:text-2xl lg:text-6xl text-purple-600 font-extrabold' >4 0 4 
         </h1>
         </Flip>
         <Slide direction='right'  delay={1000}>
         <h1 className='text-xs md:text-base text-red-500 font-extrabold' > Page not found!
         </h1>
         </Slide>
          <Slide direction='left' delay={1000}>
          <h1 className='text-xs text-purple-700 font-medium mt-1' > Oops!! something went wrong
          </h1>
          </Slide>
        
          </div>
        </div>


      </div> </>
  );



};

export default ErrorPage;