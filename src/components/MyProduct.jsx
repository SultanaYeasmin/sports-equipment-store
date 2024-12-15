
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';


const MyProduct = ({ product, setAllItems, allItems }) => {

   
    const { _id, photo, itemName, categoryName, price, time, stockQuantity, userEmail, userName, description, customization, rating } = product


    const handleDelete =(_id)=>{

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
          }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://sports-store-server.vercel.app/equipments/${_id}`,{
                  method: 'DELETE'
                })
                .then(res => res.json())
                .then(data => {
                     // console.log(data) 
                    if(data.deletedCount){
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                          })

                    }
                    const remainingItems = allItems.filter(item=> item._id !== _id)
                    setAllItems(remainingItems);
                })
                // 

              
            }
          });
    
    }

    return (


        <div className="card w-80 shadow-xl mx-auto h-[480px] bg-lime-400">
            <figure className='h-[380px] p-4'>
                <img className='w-full h-full'
                    src={photo}
                    alt={itemName} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                    <div className='text-lime-900'>{itemName}</div>
                    
                    <div className="badge badge-secondary ">{categoryName}</div>
                </h2>
                <p className='text-base text-blue-800'>{description}</p>
                <div className="card-actions justify-end">
                    <div className="badge badge-outline">Price: $ {price}</div>
                    <div className="badge badge-outline">Rating: {rating}</div>
                </div>

                <Link to={`/update/${_id}`}>
                    <button className="btn text-blue-800 text-xs btn-outline btn-sm w-full block mx-auto">Update</button>
                </Link>


                <button onClick={()=>handleDelete(_id)} className="btn text-blue-800 text-xs btn-outline btn-sm w-full block mx-auto">Delete</button>
            </div>

        </div>
    
    );
};

export default MyProduct;