import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLoaderData } from 'react-router-dom';

const Details = () => {
    const singleEquipmentData = useLoaderData();
    console.log(singleEquipmentData)
    const { photo, itemName, categoryName, description, price, rating, customization, time, stockQuantity, userEmail, userName } = singleEquipmentData;
    return (
        <div>
             <Helmet> <title>AllEquipment | EquiSports</title></Helmet>
            <div className="card bg-base-100 w-96 shadow-xl mx-auto my-20">
                <figure className=''>
                    <img  className='w-full h-full'
                        src={photo}
                        alt={itemName} />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                    {itemName}
                        <div className="badge badge-secondary">{categoryName}</div>
                    </h2>
                    <p>{description}</p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">Price: $ {price}</div>
                        <div className="badge badge-outline">Rating: {rating}</div>
                    </div>
                    <div className='text-sm'>
                        <div>Customization: {customization}</div>
                        <div>Available quantity: {stockQuantity}</div>
                        <div>Processing Time: {time}</div>
                    </div>
                    <div className='text-black-100'>
                        contact: <br /> {userName}, <br /> {userEmail}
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