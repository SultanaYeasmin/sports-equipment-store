import React from 'react';
import Animation from '../components/Animation';


const ErrorPage = () => {

  return (
    <>
      <div className='grid pb-20 grid-cols-2 w-[50%] mx-auto my-20 bg-red-200 rounded-full'>

        <div className=''>
          <Animation />
        </div>
        <div className='text-center italic my-auto bottom-7 mx-auto mr-20 w-2/3' >
          <h1 className='text-lg md:text-2xl lg:text-6xl text-red-600 ' >4 0 4 !
          </h1>
          <h1 className='text-xs md:text-base text-red-600' > Page not found!
          </h1>
          <h1 className='text-xs text-purple-700 font-medium mt-1' > Oops!! something went wrong
          </h1>

        </div>


      </div> </>
  );



};

export default ErrorPage;