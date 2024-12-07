import React from 'react';
import { Helmet } from 'react-helmet-async';
import React, { useContext, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';
import { IoMdEye } from 'react-icons/io';
import { RiEyeCloseLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';



const Login = () => {

    const { userLogin, logOut, user, setUser, signInWithGoogle} = useContext(AuthContext);
    const [showPass, setShowPass] = useState(false);

    const handleSignIn = (event) => {
        event.preventDefault();

        const form = event.target;
              const email = form.email.value;
                const password = form.password.value;

        const newUser = { email,password }
        console.log(newUser);
    
        createNewUser(email, password)
            .then((result) => {
                // Signed up 
                const user = result.user;
                setUser(user);
                console.log(user);

                Swal.fire({
                    title: "Wow!",
                    text: "Your account is signed up successfully!",
                    icon: "success"
                });


            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage);

            });
    }






    return (
        <div>
              <Helmet> <title>Login | EquiSports</title></Helmet>
              <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col">
                    <div className="text-center">
                        <h1 className="text-xl font-bold">Login!</h1>

                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <form onSubmit={handleSignIn} className="card-body">
                           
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
                                <p>Not yet signed up?</p>
                               <Link to="/register"> 
                               <button className='btn btn-sm block btn-outline btn-primary'> Register</button>
                               </Link>
                            </div>
                            <div>
                            <p>Or,</p>
                               <Link to=""> 
                               <button onClick={handleGoogleSignIn}
                               className='btn btn-sm block btn-outline btn-primary'> <FaGoogle /> Google Login!</button>
                               </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
              
        </div>
    );
};

export default Login;