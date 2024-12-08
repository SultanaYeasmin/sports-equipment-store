import React from 'react';

const Categories = () => {
    return (
        <div className='container mx-auto my-20 px-10'>
            <h1>Categories</h1>
  <div className='grid grid-cols-3 justify-between items-center gap-10 '>
            <div className="card card-compact bg-base-100 w-96 shadow-xl">
                <figure>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Sports Equipment</h2>
                   
                </div>
            </div><div className="card card-compact bg-base-100 w-96 shadow-xl">
                <figure>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Fitness Gear</h2>
                   
                </div>
            </div><div className="card card-compact bg-base-100 w-96 shadow-xl">
                <figure>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Outdoor Gear</h2>
                   
                </div>
            </div>
        </div>

        </div>
      
    );
};

export default Categories;