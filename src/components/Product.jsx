import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';

const Product = ({ product }) => {
    const {user} = useContext(AuthContext)
    const {_id, photo, itemName, categoryName, price, time, stockQuantity, userEmail, userName, description, customization, rating } = product
    return (
        <div>

            <div className="card bg-base-100 w-96 shadow-xl mx-auto my-20 h-[650px]">
                <figure className='h-[400px]'>
                    <img className='w-full h-full'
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

                    {
                        user ? 
                        <Link to={`/details/${_id}`}>
                        <button className="btn text-slate-500 text-xs btn-outline btn-sm">View details</button>
                    </Link>
                     : 
                     <Link to="/login">
                        <button className="btn text-slate-500 text-xs btn-outline btn-sm">View details</button>
                    </Link>
                    }
                   
            </div>
        </div>
        </div >
    );
};

export default Product;