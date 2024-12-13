import React, { useContext } from 'react';
import { Link} from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import { Fade } from 'react-awesome-reveal';

const Product = ({ product }) => {
    
    const { user } = useContext(AuthContext)
    const { _id, photo, itemName, categoryName, price, time, stockQuantity, userEmail, userName, description, customization, rating } = product
    return (

<Fade direction='up' triggerOnce={true}>
        <div className="card bg-blue-300 w-80 shadow-xl mx-auto h-[450px]">
            <figure className='h-[300px]'>
                <img className='w-full h-full p-5 rounded-3xl'
                    src={photo}
                    alt={itemName} />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-blue-950">
                    {itemName}
                    <div className="badge badge-secondary">{categoryName}</div>
                </h2>
                <p className='text-base text-gray-800'>{description}</p>
                <div className="card-actions justify-end">
                    <div className="badge badge-outline">Price: $ {price}</div>
                    <div className="badge badge-outline">Rating: {rating}</div>
                </div>

                {
                    (user) ?
                    <>
                        <Link to={`/details/${_id}`}>
                            <button className="btn text-slate-800 text-xs btn-outline btn-sm">View details</button>
                        </Link>
                    </>
                    :
                    <>
                        <Link to="/login">
                            <button className="btn text-slate-800 text-xs btn-outline btn-sm">View details</button>
                        </Link>
                    </>
                }
               

            </div>
        </div>
        </Fade>
    );
};

export default Product;