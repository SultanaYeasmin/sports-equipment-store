import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLoaderData } from 'react-router-dom';

const Details = () => {
    const singleEquipmentData = useLoaderData();
     // console.log(singleEquipmentData)
    const { photo, itemName, categoryName, description, price, rating, customization, time, stockQuantity, userEmail, userName } = singleEquipmentData;
    return (
        <div className='py-3'>
            <Helmet> <title>AllEquipment | EquiSports</title></Helmet>
            <div className="card w-96 shadow-xl mx-auto bg-blue-200 rounded-xl border-8 border-blue-700 ">
                <figure className=''>
                    <img className='w-full h-full p-5'
                        src={photo}
                        alt={itemName} />
                </figure>
                <div className="card-body p-4">
                    <h2 className="card-title">
                        {itemName}
                        <div className="badge badge-secondary">{categoryName}</div>
                    </h2>
                    <p className='text-base'>{description}</p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">Price: $ {price}</div>
                        <div className="badge badge-outline">Rating: {rating}</div>
                    </div>
                    <div className='text-sm'>
                        <div><span className='font-bold'>Customization:</span> <span className='text-base-400 text-xs'> {customization}</span> </div>
                        <div> <span className='font-bold'> Available quantity:</span> {stockQuantity}</div>
                        <div> <span className='font-bold'> Processing Time: </span> {time}</div>
                    </div>
                    <div className='text-black-100 text-xs'>
                        <span className='font-bold'> Contact Address:  </span> <span className='bg-yellow-500 btn btn-sm'>{userEmail}</span>
                        
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Details;

// image: "https://i.ibb.co.com/VphdZYG/Pro-Cricket-Bat.jpg",
// itemName: "Pro Cricket Bat",
// categoryName: "Sports Equipment",
// description: "High-quality cricket bat designed for professional-level performance.",
// price: 120.99,
// rating: 4.8,
// customization: "Extra grip, Hit paper included",
// processingTime: "3-5 business days",
// stockStatus: 25,
// userEmail: "john.doe@example.com",
// userName: "John Doe"