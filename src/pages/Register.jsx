import React, { useContext, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';
import { IoMdEye } from 'react-icons/io';
import { RiEyeCloseLine } from 'react-icons/ri';
import { Link, useNavigate } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';


const Register = () => {
    const { createNewUser, setUser, updateUserProfile} = useContext(AuthContext);
    const navigate = useNavigate();
    const [showPass, setShowPass] = useState(false);
    const [success, setSuccess] = useState(false);
    const handleSignUp = (event) => {
        event.preventDefault();

        const form = event.target;
        const name = form.name.value;
        const email = form.email.value;
        const photoURL = form.photoURL.value;
        const password = form.password.value;
        const newUser = { name, email, photoURL };
         // console.log(newUser)
       

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
        if (!passwordRegex.test(password)) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Password must have an uppercase and a lowercase letter, and 6 characters long!",

            });
            return;
        }
        setSuccess(false);
        createNewUser(email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                setUser(user);
            
                updateUserProfile({
                    displayName: name,
                    photoURL: photoURL
                })
                    .then(() => {
                        setSuccess(false);
                        // Profile updated!
                        navigate("/");
                    }).catch((errorU) => {
                        // An error occurred
                        //  // console.log(errorU)
                    });
            //     const newUser = { name, email, photoURL }
            // fetch('https://sports-store-server.vercel.app/users',{
            //     method: 'POST',
            //     headers: {
            //         'content-type': 'application/json'
            //     },
            //     body: JSON.stringify(newUser),
            // })
            // .then(res => res.json())
            // .then(data => {
            //     if(data.insertedId){
            //         Swal.fire({
            //             title: "Wow!",
            //            text: "Your account is signed up successfully!",
            //             icon: "success"
            //         });
            //     }
            // })

            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                 // console.log(errorCode, errorMessage);

            });
    }



    return (
        <div>
            <Helmet> <title>Register | EquiSports</title></Helmet>
            <div className="hero bg-base-200 text-blue-600">
                <div className="hero-content flex-col">
                    <div className="text-center">
                        <Fade direction='up'>
                        <h1 className="text-xl font-bold">Register your account!</h1>
                        </Fade>

                    </div>
                    <div className="card bg-base-100 w-full max-w-3xl shrink-0 shadow-2xl">
                        <form onSubmit={handleSignUp} className="card-body bg-blue-200 rounded-xl border-8 border-blue-400">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Name</span>
                                </label>
                                <input type="name" name="name" placeholder="name" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input type="email" name="email" placeholder="email" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">PhotoURL</span>
                                </label>
                                {/* <input type="url" name="photoURL" placeholder="photoURL" className="input input-bordered" required /> */}
                                <input type="text" name="photoURL" placeholder="photoURL" className="input input-bordered" required />
                            </div>
                            <div className="form-control relative">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input type={showPass ? "text" : "password"}

                                    name="password" placeholder="password" className="input input-bordered" required />
                                <button onClick={() => setShowPass(!showPass)}
                                    className='absolute right-3 top-[60%]'
                                    type="button" >
                                    {
                                        showPass ? <IoMdEye /> : <RiEyeCloseLine />
                                    }
                                </button>
                            </div>
                            <div className="form-control mt-3">
                                <input type="submit" value="Register" className="btn btn-primary" />
                            </div>
                            <div className='flex mt-5'>
                                <p className='text-base'>Already signed up?</p>
                               <Link to="/login"> 
                               <button className='btn btn-sm block btn-outline btn-primary'> Login</button>
                               </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;


// https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Floved-pic&psig=AOvVaw1JCA4IiRNsvaiYcz_MewWH&ust=1733625664458000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCKjks4LRlIoDFQAAAAAdAAAAABAE