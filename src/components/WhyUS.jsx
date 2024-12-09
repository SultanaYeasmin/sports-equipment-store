import React from 'react';
import { IoMdClock } from "react-icons/io";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { MdHighQuality } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
const WhyUS = () => {
    return (
        <div className='mb-20'>

            <h1 className='text-2xl text-center font-extrabold'>Why Choose Us?</h1>
            <p className='text-md text-center font-normal'>
                We are here for you with outstanding feature:
            </p>
            <div className='flex justify-between items-center mt-10'>
                <div className='font-medium text-base bg-slate-200 p-10 rounded-3xl'>
                    <div className='flex justify-center'>
                        <IoMdClock />
                    </div>
                    <p>Fast Delivery</p>
                </div>
                <div className='font-medium text-base bg-slate-200 p-10 rounded-3xl'>
                    <div className='flex justify-center'>
                        <FaMoneyBill1Wave />
                    </div>
                    <p>affordable prices</p>
                </div>
                <div className='font-medium text-base bg-slate-200 p-10 rounded-3xl'>
                    <div className='flex justify-center'>
                        <MdHighQuality />
                    </div>
                    <p>High-Quality Gear</p>
                </div>
                <div className='font-medium text-base bg-slate-200 p-10 rounded-3xl'>
                    <div className='flex justify-center'>
                        <BiSupport />
                    </div>
                    <p>24/7 Support</p>
                </div>
            </div>
        </div>
    );
};

export default WhyUS;