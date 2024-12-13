import React from 'react';
import rev1 from "./../assets/rev1.jpg"
import rev2 from "./../assets/rev2.jpg"
import rev3 from "./../assets/rev3.jpg"
import rev4 from "./../assets/rev4.jpg"
import { Fade } from 'react-awesome-reveal';
const Reviews = () => {
    return (
        <Fade direction='up' triggerOnce={true}>
        <div className='my-20 px-2 '>
            <h1 className='text-center font-extrabold text-3xl'>Reviews</h1>
            <p className='text-base text-center my-4'>We have excellent reviews about our website:</p>
            <div className='lg:grid lg:grid-cols-[2fr_1fr] gap-20 my-10'>
                <div className='bg-blue-300 p-5 rounded-3xl my-10'>
                    <div className='flex gap-20 items-center' >
                        <img className='h-11 w-11 rounded-full' src={rev1} alt="" />
                        <div className="rating gap-1">
                            <input type="radio" name="rating-3" className="mask mask-heart bg-red-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-orange-400" defaultChecked />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-yellow-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-lime-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-green-400" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <p className='text-gray-600 text-lg'>"I am very much satisfied with their products"</p>
                        <p className='text-gray-600 text-sm mt-2'>-- by John Smith</p>
                    </div>
                </div>
                <div className='bg-blue-300 p-5 rounded-3xl'>
                    <div className='flex gap-20 items-center' >
                        <img className='h-11 w-11 rounded-full' src={rev2} alt="" />
                        <div className="rating gap-1">
                            <input type="radio" name="rating-3" className="mask mask-heart bg-red-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-orange-400" defaultChecked />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-yellow-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-lime-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-green-400" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <p className='text-gray-600 text-lg'>"Amazing customer service and high-quality sports gear!"</p>
                        <p className='text-gray-600 text-sm mt-2'>-- by Jane DOe</p>
                    </div>
                </div>
            </div>
            <div className='lg:grid lg:grid-cols-[1fr_2fr] gap-20 my-10'>
                <div className='bg-blue-300 p-5 rounded-3xl'>
                    <div className='flex gap-20 items-center' >
                        <img className='h-11 w-11 rounded-full' src={rev3} alt="" />
                        <div className="rating gap-1">
                            <input type="radio" name="rating-3" className="mask mask-heart bg-red-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-orange-400" defaultChecked />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-yellow-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-lime-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-green-400" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <p className='text-gray-600 text-lg'>"Affordable prices and a wide variety of products. Highly recommended!"</p>
                        <p className='text-gray-600 text-sm mt-2'>--by Alif Islam</p>
                    </div>
                </div>
                <div className='bg-blue-300 p-5 rounded-3xl my-10'>
                    <div className='flex gap-20 items-center' >
                        <img className='h-11 w-11 rounded-full' src={rev4} alt="" />
                        <div className="rating gap-1">
                            <input type="radio" name="rating-3" className="mask mask-heart bg-red-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-orange-400" defaultChecked />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-yellow-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-lime-400" />
                            <input type="radio" name="rating-3" className="mask mask-heart bg-green-400" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <p className='text-gray-600 text-lg'>"The quality of the equipment is excellent, and the delivery was fast!"</p>
                        <p className='text-gray-600 text-sm mt-2'>--by Joseph Sidiqque</p>
                    </div>
                </div>
            </div>

        </div></Fade>
    );
};

export default Reviews;

// [ Photo ]  ★★★★☆
// "The quality of the equipment is excellent, and the delivery was fast!"
// - John D.