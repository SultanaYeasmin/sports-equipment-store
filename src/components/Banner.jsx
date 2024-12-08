import React from 'react';
import one from "./../assets/one.jpg"
import two from "./../assets/two.jpg"
import three from "./../assets/three.jpg"
import four from "./../assets/four.jpg"

const Banner = () => {
    return (
        <div className='max-w-3xl py-20 mx-auto'>
            <div className="carousel h-[500px]">
                <div id="item1" className="carousel-item w-full mx-auto">
                    <img
                        src={one}
                        className="w-full" />
                </div>
                <div id="item2" className="carousel-item w-full">
                    <img
                        src={two}
                        className="w-full" />
                </div>
                <div id="item3" className="carousel-item w-full">
                    <img
                        src={three}
                        className="w-full" />
                </div>
                <div id="item4" className="carousel-item w-full">
                    <img
                        src={four}
                        className="w-full" />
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