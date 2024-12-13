import React from 'react';
import one from "./../assets/one.jpg"
import two from "./../assets/two.jpg"
import three from "./../assets/three.jpg"
import four from "./../assets/four.jpg"
import { Link } from 'react-router-dom';
import { Fade } from "react-awesome-reveal";

const Banner = () => {
    return (
        <div className='lg:w-[60%] py-5 mx-auto'>
            <div className="carousel h-[400px]">
            <div id="item1" className="carousel-item w-full relative">
                    <img
                        src={three}
                        className="w-full" />
                    <div className="bottom-[40%] left-[30%] text-center text-black rounded absolute">
                    {/* <div className=''> */}
                   <div className='md:bg-gradient-to-b from-blue-500 py-3'>
                   <Fade triggerOnce={true} direction='down'>
                            <h2 className="text-base md:text-xl  font-bold text-white">Speed & Performance</h2>
                        </Fade>
                        <Fade triggerOnce={true}>
                            <p className="my-2 text-[10px] md:text-sm px-10 text-white">Equip yourself with high-performance gear.</p>
                        </Fade>
                  
                        <Fade triggerOnce={true} direction='up'>
                            <Link to="/allEquipment" className="bg-blue-600 text-white btn btn-md">Shop Now</Link>
                        </Fade> </div>
                    </div>
                      
                    {/* </div> */}
                </div>
                <div id="item2" className="carousel-item w-full relative">
                    <img
                        src={one}
                        className="w-full" />

                    <div className="absolute top-[20%] left-1/5 text-center text-black md:bg-gradient-to-b from-blue-500 py-3">
                        <Fade triggerOnce={true} direction='down'>
                            <h2 className="text-base md:text-xl font-bold">Affordable Prices</h2>
                        </Fade>
                        <Fade triggerOnce={true}>
                            <p className="my-2 text-sm px-10">Get the best value for your money.</p>
                        </Fade>
                        <Fade triggerOnce={true} direction='up'>
                            <Link to="/allEquipment" className="bg-blue-600 text-white btn btn-md">Shop Now</Link>
                        </Fade>




                    </div>
                </div>
                <div id="item3" className="carousel-item w-full relative">
                    <img
                        src={two}
                        className="w-full" />
                    <div className="absolute top-[60%] left-1/4 text-center text-white">
                        <h2 className="text-base md:text-xl  font-bold">Best Sports Gear</h2>
                        <p className="my-2 text-sm px-10">Get the best sports equipment for all levels.</p>

                        <Link to="/allEquipment" className="px-6 py-2 bg-blue-600 from-amber-600 text-white rounded-full">Shop Now</Link>
                    </div>
                </div>
               
                <div id="item4" className="carousel-item w-full relative">
                    <img
                        src={four}
                        className="w-full" />
                    <div className="absolute top-[60%] left-[50%] text-center text-white bg-gradient-to-l bg">
                        <h2 className="text-base md:text-xl  font-bold">Top Quality Apparel</h2>
                        <p className="my-2 text-sm px-10">Discover apparel that enhances your performance.</p>

                        <Link to="/allEquipment" className="px-6 py-2 bg-blue-600 text-white rounded-full">Shop Now</Link>
                    </div>
                </div>
            </div>
            <div className="flex w-full justify-center gap-2 py-2">
                <a href="#item1" className="btn btn-xs">1</a>
                <a href="#item2" className="btn btn-xs">2</a>
                <a href="#item3" className="btn btn-xs">3</a>
                <a href="#item4" className="btn btn-xs">4</a>
            </div>
        </div>
    );
};

export default Banner;