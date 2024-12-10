import React from 'react';
import one from "./../assets/one.jpg"
import two from "./../assets/two.jpg"
import three from "./../assets/three.jpg"
import four from "./../assets/four.jpg"
import { Link } from 'react-router-dom';
import { Fade } from "react-awesome-reveal";

const Banner = () => {
    return (
        <div className='max-w-3xl py-20 mx-auto'>
            <div className="carousel h-[500px]">
                <div id="item1" className="carousel-item w-full relative">
                    <img
                        src={one}
                        className="w-full" />

                    <div className="absolute top-[20%] left-1/5 text-center text-black">
                        <Fade triggerOnce={true} direction='down'>
                            <h2 className="text-xl font-bold">Affordable Prices</h2>
                        </Fade>
                        <Fade triggerOnce={true}>
                            <p className="my-2 text-sm px-10">Get the best value for your money.</p>
                        </Fade>
                        <Fade triggerOnce={true} direction='up'>
                            <Link href="#shop" className="px-6 py-2 bg-blue-600 text-white rounded-full">Shop Now</Link>
                        </Fade>




                    </div>
                </div>
                <div id="item2" className="carousel-item w-full relative">
                    <img
                        src={two}
                        className="w-full" />
                    <div className="absolute top-[60%] left-1/4 text-center text-white">
                        <h2 className="text-xl font-bold">Best Sports Gear</h2>
                        <p className="my-2 text-sm px-10">Get the best sports equipment for all levels.</p>

                        <Link href="#shop" className="px-6 py-2 bg-blue-600 text-white rounded-full">Shop Now</Link>
                    </div>
                </div>
                <div id="item3" className="carousel-item w-full relative">
                    <img
                        src={three}
                        className="w-full" />
                    <div className="absolute top-[20%] left-1/5 text-center text-black">
                        <h2 className="text-xl font-bold">Speed & Performance</h2>
                        <p className="my-2 text-sm px-10">Equip yourself with high-performance gear.</p>

                        <Link href="#shop" className="px-6 py-2 bg-blue-600 text-white rounded-full">Shop Now</Link>
                    </div>
                </div>
                <div id="item4" className="carousel-item w-full relative">
                    <img
                        src={four}
                        className="w-full" />
                    <div className="absolute top-[60%] left-[50%] text-center text-white">
                        <h2 className="text-xl font-bold">Top Quality Apparel</h2>
                        <p className="my-2 text-sm px-10">Discover apparel that enhances your performance.</p>

                        <Link href="#shop" className="px-6 py-2 bg-blue-600 text-white rounded-full">Shop Now</Link>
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