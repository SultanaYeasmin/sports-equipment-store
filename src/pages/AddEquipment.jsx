import React, { useContext } from 'react';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthProvider';
import { Fade } from 'react-awesome-reveal';

const AddEquipment = () => {
    const { user } = useContext(AuthContext);
    const { email, displayName } = user || {};

    const handleSubmit = e => {

        e.preventDefault();
        const form = e.target;
        const photo = form.photoUrl.value;
        const itemName = form.itemName.value;
        const categoryName = form.categoryName.value;
        const price = form.price.value;
        const time = form.time.value;
        const stockQuantity = form.stockQuantity.value;
        const description = form.description.value;
        const customization = form.customization.value;
        const rating = form.rating.value;

        const userEmail = email;
        const userName = displayName;

        const newProduct = {
            photo, itemName, categoryName, price, time,
            stockQuantity, userEmail, userName, description, customization, rating
        }

         // console.log(newProduct);

        fetch("https://sports-store-server.vercel.app/equipments", {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newProduct)
        })
            .then(res => res.json())
            .then(data => {
                const insertedId = data.insertedId;
                if (insertedId) {
                    Swal.fire({
                        title: "Good job!",
                        text: "You have added new equipment!",
                        icon: "success"
                    });
                }
                //  // console.log(insertedId)
                form.reset();
            })




    }


    return (
        <div>
            <Helmet> <title>Add Equipment | EquiSports</title></Helmet>
            <div className="hero">
                <div className="hero-content flex-col ">
                    <div className="text-center">
                       <Fade direction="up">
                       <h1 className="text-xl font-bold text-blue-400">Add Equipment!</h1>
                       </Fade>

                    </div>
                    <div className="card bg-base-100 w-full max-w-3xl shrink-0 shadow-2xl">
                        <form className="card-body bg-blue-200 rounded-xl border-8 border-blue-400" onSubmit={handleSubmit}>
                            {/* first row */}
                            <div className="flex flex-col md:flex-row md:gap-5">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Image</span>
                                    </label>
                                    <input name="photoUrl" type="url" placeholder="photoUrl" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Item Name</span>
                                    </label>
                                    <input name="itemName" type="text" placeholder="Item Name" className="input input-bordered" required />

                                </div>
                            </div>

                            {/* second row */}
                            <div className="flex flex-col md:flex-row md:gap-5">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Category Name</span>
                                    </label>
                                    <input type="text" name='categoryName'
                                        placeholder="Category Name" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Price</span>
                                    </label>
                                    <input name='price' type="text" placeholder="Price" className="input input-bordered" required />

                                </div>
                            </div>

                            {/* third row */}
                            <div className="flex flex-col md:flex-row md:gap-5">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">
                                            Processing Time
                                        </span>
                                    </label>
                                    <input name='time'
                                        type="text" placeholder="Processing Time" className="input input-bordered" required />

                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Stock Status</span>
                                    </label>
                                    <input name="stockQuantity"
                                        type="text" placeholder="Stock Status" className="input input-bordered" required />

                                </div>
                            </div>
                            {/* fourth row */}
                            <div className="">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Description</span>
                                    </label>
                                    <textarea
                                        name='description'
                                        placeholder="Description"
                                        className="textarea textarea-bordered textarea-lg  w-full "></textarea>
                                </div>
                            </div>
                            <div className="">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text"> Customization</span>
                                    </label>
                                    <textarea
                                        name='customization'
                                        placeholder="Customization"
                                        className="textarea textarea-bordered textarea-lg  w-full "></textarea>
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
                                    <input name='rating'
                                        type="text" placeholder="Rating" className="input input-bordered" required />
                                </div>
                            </div>

                            {/* sixth row */}
                            {/* <div className="flex flex-col md:flex-row md:gap-5">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">User Email</span>
                                    </label>
                                    <input name='userEmail'
                                     type="email" placeholder="User Email" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">User Name</span>
                                    </label>
                                    <input name='userName'
                                     type="text" placeholder="User Name" className="input input-bordered" required />

                                </div>
                            </div> */}


                            <div className="form-control mt-6">
                                <input type="submit" value="Add Equipment" className="btn btn-primary" />

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddEquipment;