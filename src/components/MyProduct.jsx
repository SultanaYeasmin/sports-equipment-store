
import { Link } from 'react-router-dom';


const MyProduct = ({ product }) => {

   
    const { _id, photo, itemName, categoryName, price, time, stockQuantity, userEmail, userName, description, customization, rating } = product


    const handleDelete =(_id)=>{
    
    }

    return (


        <div className="card bg-base-100 w-96 shadow-xl mx-auto h-[600px]">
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
                <p className='text-base text-gray-500'>{description}</p>
                <div className="card-actions justify-end">
                    <div className="badge badge-outline">Price: $ {price}</div>
                    <div className="badge badge-outline">Rating: {rating}</div>
                </div>

                <Link to={`/update/${_id}`}>
                    <button className="btn text-slate-500 text-xs btn-outline btn-sm w-full block mx-auto">Update</button>
                </Link>


                <button onClick={()=>{handleDelete(_id)}} className="btn text-slate-500 text-xs btn-outline btn-sm w-full block mx-auto">Delete</button>
            </div>

        </div>
    
    );
};

export default MyProduct;