import React from 'react';
import { useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Fade } from 'react-awesome-reveal';
import { AuthContext } from '../provider/AuthProvider';
import { useContext} from 'react';

const Update = () => {
    const { user } = useContext(AuthContext);
    const { email, displayName } = user || {};

    const singleEquipmentData = useLoaderData();
     // console.log(singleEquipmentData)
    const {_id, photo, itemName, categoryName, description, price, rating, customization, time, stockQuantity, userEmail, userName } = singleEquipmentData;


    const handleSubmit = e => {
        e.preventDefault();
        const form = e.target;
        const photo = form.photoUrl.value;
        const itemName = form.itemName.value;
        const categoryName = form.categoryName.value;
        const price = form.price.value;
        const time = form.time.value;
        const stockQuantity = form.stockQuantity.value;
        const userEmail = email;
        const userName = displayName;
        const description = form.description.value;
        const customization = form.customization.value;
        const rating = form.rating.value;
        const updatedProduct = {photo, itemName, categoryName,price, time, stockQuantity, userEmail, userName, description, customization, rating}
       
         // console.log(updatedProduct);
        
        fetch(`https://sports-store-server.vercel.app/equipments/${_id}`, {
            method:'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        })
        .then(res => res.json())
        .then(data => {
           
            if(data.modifiedCount){
                Swal.fire({
                    title: "Wow!",
                    text: "You have updated equipment data!",
                    icon: "success"
                  });
            }
            //  // console.log(insertedId)
            form.reset();
    })



      
    }
    return (
        <div>
            <div className="hero bg-base-200">
                <div className="hero-content flex-col text-blue-600">
                    <div className="text-center">
                    <Fade direction="up">
                    <h1 className="text-xl font-bold text-blue-800">Update Equipment!</h1>
                    </Fade>

                    </div>
                    <div className="card bg-base-100 w-full max-w-3xl shrink-0 shadow-2xl">
                        <form className="card-body bg-sky-400 rounded-xl border-2 border-green-700 p-4" onSubmit={handleSubmit}>
                            {/* first row */}
                            <div className="flex md:gap-5 flex-col md:flex-row">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Image</span>
                                    </label>
                                    <input defaultValue={photo} name="photoUrl" type="url" placeholder="photoUrl" className="input input-bordered text-gray-500 text-[10px]" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Item Name</span>
                                    </label>
                                    <input defaultValue={itemName} name="itemName" type="text" placeholder="Item Name" className="input input-bordered text-gray-500 text-[10px] " required />

                                </div>
                            </div>

                            {/* second row */}
                            <div className="flex md:gap-5 flex-col md:flex-row ">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Category Name</span>
                                    </label>
                                    <input defaultValue={categoryName}
                                     type="text" name='categoryName'
                                        placeholder="Category Name" className="input input-bordered text-gray-500 text-[10px]" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Price</span>
                                    </label>
                                    <input defaultValue={price} name='price' type="number" placeholder="Price" className="input input-bordered text-gray-500 text-[10px]" required />

                                </div>
                            </div>

                            {/* third row */}
                            <div className="flex md:gap-5 flex-col md:flex-row ">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">
                                            Processing Time
                                        </span>
                                    </label>
                                    <input defaultValue={time} name='time'
                                        type="text" placeholder="Processing Time" className="input input-bordered text-gray-500 text-[10px]" required />

                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Stock Status</span>
                                    </label>
                                    <input defaultValue={stockQuantity} name="stockQuantity"
                                        type="text" placeholder="Stock Status" className="input input-bordered text-gray-500 text-[10px]" required />

                                </div>
                            </div>
                            {/* fourth row */}
                            <div className="">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Description</span>
                                    </label>
                                    <textarea
                                    defaultValue={description}
                                        name='description'
                                        placeholder="Description"
                                        className="textarea textarea-bordered textarea-lg w-full text-gray-500 text-[10px] "></textarea>
                                </div>
                            </div>
                            <div className="">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text"> Customization</span>
                                    </label>
                                    <textarea
                                    defaultValue={customization}
                                        name='customization'
                                        placeholder="Customization"
                                        className="textarea textarea-bordered textarea-lg text-gray-500 text-[10px] w-full "></textarea>
                                </div>
                            </div>
                            {/* fifth row */}
                            <div className="">

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">
                                            Rating
                                        </span>
                                    </label>
                                    <input defaultValue={rating} name='rating'
                                        type="text" placeholder="Rating" className="input input-bordered text-gray-500 text-[10px]" required />
                                </div>
                            </div>

                            {/* sixth row */}
                            {/* <div className="flex md:gap-5 flex-col md:flex-row ">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">User Email</span>
                                    </label>
                                    <input defaultValue={userEmail} name='userEmail'
                                        type="email" placeholder="User Email" className="input input-bordered text-gray-500 text-[10px]" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">User Name</span>
                                    </label>
                                    <input defaultValue={userName} name='userName'
                                        type="text" placeholder="User Name" className="input input-bordered text-gray-500 text-[10px]" required />

                                </div>
                            </div> */}


                            <div className="form-control mt-6">
                                <input type="submit" value="Update Data" className="btn btn-primary" />

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Update;