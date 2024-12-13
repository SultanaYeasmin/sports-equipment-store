import React from 'react';
import sports from "./../assets/sports.jpg"
import indoor from "./../assets/indoor.jpg"
import outdoor from "./../assets/outdoor.jpg"
import sportsWear from "./../assets/sports-wear.jpg"
import fitness from "./../assets/fitness gear.jpg"
import misc from "./../assets/misc.jpg"
import { Fade } from 'react-awesome-reveal';
const Categories = () => {
    return (
        <Fade direction='up' triggerOnce={true}>
            <div className='container mx-auto my-20 px-10 bg-lime-600 rounded-md p-10 '>
                <div>
                    <h1 className='text-3xl text-center text-extrabold text-white'>Categories</h1>
                    <p className='text-base text-center my-4 text-white'>We have items of following categories:</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 justify-between items-center gap-10'>
                    <div className="card card-compact bg-base-100 w-full h-[280px] shadow-xl">
                        <figure>
                            <img className='h-[350px]'
                                src={sports}
                                alt={sports}/>
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Sports Equipment</h2>
                        </div>
                    </div><div className="card card-compact bg-base-100 w-full h-[280px] shadow-xl">
                        <figure>
                            <img className='h-[350px]'
                                src={fitness}
                                alt={sports} />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Fitness Gear</h2>

                        </div>
                    </div>
                    <div className="card card-compact bg-base-100 w-full h-[280px]  shadow-xl">
                        <figure>
                            <img className='h-[350px]'
                                src={outdoor}
                                alt={sports} />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Outdoor Gear</h2>

                        </div>
                    </div>
                    <div className="card card-compact bg-base-100 w-full h-[280px]  shadow-xl">
                        <figure>
                            <img className='h-[350px]'
                                src={indoor}
                                alt={sports} />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Indoor Games</h2>

                        </div>
                    </div>
                    <div className="card card-compact bg-base-100 w-full h-[280px]  shadow-xl">
                        <figure>
                            <img className='h-[350px]'
                                src={sportsWear}
                                alt={sports} />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Sports wear</h2>

                        </div>
                    </div>
                    <div className="card card-compact bg-base-100 w-full h-[280px]  shadow-xl">
                        <figure>
                            <img className='h-[350px]'
                                src={misc}
                                alt={sports} />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Misc. items</h2>

                        </div>
                    </div>
                </div>

            </div>

        </Fade>


    );
};

export default Categories;