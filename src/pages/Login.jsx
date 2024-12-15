import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useContext, useState } from 'react';
import { useLocation } from 'react-router'
import { AuthContext } from '../provider/AuthProvider';
import Swal from 'sweetalert2';
import { FaGoogle } from "react-icons/fa";
import { IoMdEye } from 'react-icons/io';
import { RiEyeCloseLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router";
import { Flip } from 'react-awesome-reveal';


const Login = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    const {userLogin, signInWithGoogle, setUser} = useContext(AuthContext);
    const [showPass, setShowPass] = useState(false);

    const handleSignIn = (event) => {
        event.preventDefault();

        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;

        const signinUserIntro = { email, password }
         // console.log(signinUserIntro);

        userLogin(email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                setUser(user);
                 // console.log(user);
                navigate((location?.state) ? "location.state" : "/");

                Swal.fire({
                    title: "Wow!",
                    text: "You r logged-in successfully!",
                    icon: "success"
                });


            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                 // console.log(errorCode);
                 // console.log(errorMessage);
                Swal.fire({

                    icon: "error",
                    title: "Oops...",
                    text: "Please check email/password!",

                });

            });
    }

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then((result) => {

                const user = result.user;
                 // console.log(user)
                setUser(user);
                Swal.fire({
                    title: "Wow!",
                    text: "Your google account is signed in successfully!",
                    icon: "success"
                });

            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                 // console.log(errorCode, errorMessage)
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Please check Password!",

                });
                // ...
            });

    }




    return (
        <div>
            <Helmet><title>Login | EquiSports</title></Helmet>

            <div className="hero bg-base-200 text-blue-600">
                <div className="hero-content flex-col">
                    <div className="text-center">
                       <Flip>
                       <h1 className="text-xl font-bold text-blue-800">Login Form</h1>
                       </Flip>

                    </div>
                    <div className="card bg-base-100 w-full max-w-3xl shrink-0 shadow-2xl">
                        <form onSubmit={handleSignIn} className="card-body bg-blue-200 rounded-xl border-8 border-blue-400">

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input type="email" name="email" placeholder="email" className="input input-bordered" required />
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
                                <input type="submit" value="Login" className="btn btn-primary" />
                            </div>
                            <div className='flex mt-5'>
                                <p className='text-base'>Not yet signed up?</p>
                                <Link to="/register">
                                    <button className='btn btn-sm block btn-outline btn-primary'>Register</button>
                                </Link>
                            </div>
                            <div className="flex gap-5">
                                <p className="text-gray-400 text-base">Or,</p>

                                <button onClick={handleGoogleSignIn}
                                    className='btn btn-sm btn-outline btn-primary flex'> <FaGoogle /> Google Login!</button>

                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Login;