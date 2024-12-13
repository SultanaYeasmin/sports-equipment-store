import React from 'react';
import { IoMdClock } from "react-icons/io";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { MdHighQuality } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import { Fade } from 'react-awesome-reveal';


const WhyUS = () => {
    return (
        <div className='pb-20'>
            <Fade direction='up' triggerOnce={true}>
                <h1 className='text-2xl text-center font-extrabold text-blue-700'>Why Choose Us?</h1>
                <p className='text-base text-center font-normal text-blue-700'>
                    We are here for you with outstanding feature:
                </p>
                <div className='grid grid-cols-2 gap-5 lg:grid-cols-4 justify-between items-center mt-10 px-3'>
                    <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                        <div className='flex justify-center text-blue-700'>
                            <IoMdClock />
                        </div>
                        <p className='text-center'>Fast Delivery</p>
                    </div>
                    <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                        <div className='flex justify-center text-blue-700'>
                            <FaMoneyBill1Wave />
                        </div>
                        <p className='text-center'>affordable prices</p>
                    </div>
                    <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                        <div className='flex justify-center text-blue-700'>
                            <MdHighQuality />
                        </div>
                        <p className='text-center'>High-Quality Gear</p>
                    </div>
                    <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                        <div className='flex justify-center text-blue-700'>
                            <BiSupport />
                        </div>
                        <p className='text-center'>24/7 Support</p>
                    </div>
                </div></Fade>
        </div>
    );
};

export default WhyUS;