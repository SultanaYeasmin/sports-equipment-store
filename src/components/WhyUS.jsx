import React from 'react';
import { IoMdClock } from "react-icons/io";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { MdHighQuality } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
const WhyUS = () => {
    return (
        <div className='pb-20'>

            <h1 className='text-2xl text-center font-extrabold text-blue-700'>Why Choose Us?</h1>
            <p className='text-md text-center font-normal text-blue-700'>
                We are here for you with outstanding feature:
            </p>
            <div className='flex justify-between items-center mt-10'>
                <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                    <div className='flex justify-center text-blue-700'>
                        <IoMdClock />
                    </div>
                    <p>Fast Delivery</p>
                </div>
                <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                    <div className='flex justify-center text-blue-700'>
                        <FaMoneyBill1Wave />
                    </div>
                    <p>affordable prices</p>
                </div>
                <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                    <div className='flex justify-center text-blue-700'>
                        <MdHighQuality />
                    </div>
                    <p>High-Quality Gear</p>
                </div>
                <div className='font-medium text-base bg-sky-200 p-10 rounded-3xl text-blue-700'>
                    <div className='flex justify-center text-blue-700'>
                        <BiSupport />
                    </div>
                    <p>24/7 Support</p>
                </div>
            </div>
        </div>
    );
};

export default WhyUS;