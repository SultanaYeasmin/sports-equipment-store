import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import './Navbar.css'


const Navbar = () => {
  const { logOut, user } = useContext(AuthContext);
  console.log(user)
  const { photoURL, displayName } = user || {};
  console.log(photoURL, displayName);
  console.log(user)

  return (
    <div>
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
              <NavLink to='/'><li>Home</li></NavLink>
              <NavLink to="/allEquipment"><li>All Sports Equipment</li></NavLink>
              {
                user && <>
                  <NavLink to="/addEquipment" className='mx-5'><li>Add Equipment</li></NavLink>
                </>
              }
              {
                user && <>
                  <NavLink to="/myEquipmentList"><li>My Equipment List</li></NavLink>
                </>
              }
              {/* <NavLink to="/register"><li>Register</li></NavLink>
              <NavLink to="/login"><li>Login</li></NavLink> */}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">EquiSports </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <NavLink to='/'><li className='mx-5'>Home</li></NavLink>

            <NavLink to="/allEquipment"><li>All Sports Equipment</li></NavLink>
            {
              user && <>
                <NavLink to="/addEquipment" className='mx-5'><li>Add Equipment</li></NavLink>
              </>
            }
            {
              user && <>
                <NavLink to="/myEquipmentList"><li>My Equipment List</li></NavLink>
              </>
            }
          </ul>

        </div>
        <div className="navbar-end">
          {
            (user) ? <>
              <div className="flex items-center gap-10">
                <div className="container relative">
                  <img className="rounded-full w-12 h-12" src={photoURL} />
                  <div className="overlay">{displayName}</div>
                </div>
                <Link to="/"> 
                 <button onClick={logOut}
                 className="p-0 w-20 btn btn-outline">Log Out</button>
                 </Link>
              </div>
            </>
              :
              <>
                <NavLink to="/register" className='mx-5 btn btn-outline btn-sm btn-info'>Register</NavLink>
                <NavLink to="/login" className='btn btn-outline btn-sm btn-info'>Login</NavLink>
              </>
          }

        </div>
      </div>
    </div>
  );
};

export default Navbar;