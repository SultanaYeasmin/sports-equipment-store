import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import './Navbar.css'
import Swal from 'sweetalert2';
import { Fade } from 'react-awesome-reveal';
import { root } from 'postcss';


const Navbar = () => {
  const { logOut, user } = useContext(AuthContext);
  console.log(user)
  const { photoURL, displayName } = user || {};
  console.log(photoURL, displayName);
  console.log(user)

  const handleToggle =()=> {
  console.log("toggle")
   const element = document.getElementById("root");
   console.log(element)
   element.classList.toggle("dark-mode");
  }



  const handleLogOut = () => {
    logOut()
      .then(() => {

        console.log("Sign-out successful.")
        Swal.fire({
          title: "Wow!",
          text: "Sign-out successful!",
          icon: "success"
        });
        // Sign-out successful.
      })

      .catch((error) => {
        // An error happened.
        console.log(" not successful.")
        Swal.fire({
          title: "oops!",
          text: "not successful!",
          icon: "success"
        });
      });
  }




  return (
    <div>

      <div className="navbar bg-sky-600 text-white justify-between">

        <div className="justify-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content rounded-box z-[1] mt-3 w-52 p-2 shadow bg-sky-600">
              <NavLink to='/'><li>Home</li></NavLink>
              <NavLink to="/allEquipment"><li>All Sports Equipment</li></NavLink>
              {
                (user) && <>
                  <NavLink to="/addEquipment" className=''><li>Add Equipment</li></NavLink>
                </>
              }
              {
                (user) && <>
                  <NavLink to="/myEquipmentList"><li>My Equipment List</li></NavLink>
                </>
              }
              {/* <NavLink to="/register"><li>Register</li></NavLink>
              <NavLink to="/login"><li>Login</li></NavLink> */}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">EquiSports </a>
        </div>
        <Fade cascade damping={0.2}>
          <div className="navbar-center hidden lg:flex ">

            <ul className="menu menu-horizontal px-1">
              <NavLink to='/'><li className='mx-5'>Home</li></NavLink>

              <NavLink to="/allEquipment"><li>All Sports Equipment</li></NavLink>
              {
                (user) && <>
                  <NavLink to="/addEquipment" className='lg:mx-5'><li>Add Equipment</li></NavLink>
                </>
              }
              {
                (user) && <>
                  <NavLink to="/myEquipmentList"><li>My Equipment List</li></NavLink>
                </>
              }
             <li className='mx-5'>
                {/* <button onClick={handleToggle} type="checkbox" className="toggle toggle-info" defaultChecked /> */}
                <input onClick={handleToggle} type="checkbox" className="toggle toggle-info" defaultChecked />
               </li>
            </ul>

          </div>
        </Fade>
        <div className="justify-end">
          {
            user ?
              <>
                <div className="flex items-center gap-1 ">
                  <div className="container relative">
                    <img className="rounded-full w-12 h-12 mr-3" src={photoURL} />
                    <div className="overlay">{displayName}</div>
                  </div>
                  <Link to="/">
                    <button onClick={handleLogOut}
                      className="p-0 w-20 btn btn-sm text-xs mr-3">Log Out</button>
                  </Link>
                </div>
              </>

              :

              <>
                <NavLink to="/register" className='mx-2 btn btn-outline btn-sm text-white'>Register</NavLink>
                <NavLink to="/login" className='btn btn-outline btn-sm text-white'>Login</NavLink>

              </>
          }
          {/* <input type="checkbox" value="synthwave" className="toggle theme-controller ml-4"  /> */}
        </div>
      </div>

    </div>
  );
};

export default Navbar;