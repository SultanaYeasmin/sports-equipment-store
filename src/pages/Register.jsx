// import React, { useContext } from 'react';
// import { AuthContext } from '../provider/AuthProvider';

// const Register = () => {
//     const { createNewUser, setUser } = useContext(AuthContext);

//     const handleSignUp = (event) => {
//         event.preventDefault();

//         const form = event.target;
//         const name = form.name.value;
//         const email = form.email.value;
//         const photoURL = form.photoURL.value;
//         const password = form.password.value;


//         const newUser = { name, email, photoURL, password }
//         console.log(newUser);

//         createNewUser(email, password)
//             .then((userCredential) => {
//                 // Signed up 
//                 const user = userCredential.user;
//                 setUser(user);
//                 console.log(user);
                
//             })
//             .catch((error) => {
//                 const errorCode = error.code;
//                 const errorMessage = error.message;
//                 console.log(errorCode, errorMessage);
//                 // ..
//             });
//     }



//     return (
//         <div>
//             <div className="hero bg-base-200 min-h-screen">
//                 <div className="hero-content flex-col">
//                     <div className="text-center">
//                         <h1 className="text-xl font-bold">Register your account!</h1>

//                     </div>
//                     <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//                         <form onSubmit={handleSignUp} className="card-body">
//                             <div className="form-control">
//                                 <label className="label">
//                                     <span className="label-text">Name</span>
//                                 </label>
//                                 <input type="email" name="name" placeholder="name" className="input input-bordered" required />
//                             </div>
//                             <div className="form-control">
//                                 <label className="label">
//                                     <span className="label-text">Email</span>
//                                 </label>
//                                 <input type="email" name="email" placeholder="email" className="input input-bordered" required />
//                             </div>
//                             <div className="form-control">
//                                 <label className="label">
//                                     <span className="label-text">PhotoURL</span>
//                                 </label>
//                                 <input type="email" name="photoURL" placeholder="photoURL" className="input input-bordered" required />
//                             </div>
//                             <div className="form-control">
//                                 <label className="label">
//                                     <span className="label-text">Password</span>
//                                 </label>
//                                 <input type="password" name="password" placeholder="password" className="input input-bordered" required />
//                                 {/* <label className="label">
//                                     <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
//                                 </label> */}
//                             </div>
//                             <div className="form-control mt-3">
//                                 <input type="submit" value="Register" className="btn btn-primary"/>
                              
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Register;