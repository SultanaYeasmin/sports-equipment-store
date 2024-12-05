// import React, { useContext } from 'react';
// import { Navigate, useLocation } from 'react-router-dom';



// const PrivateRoute = ({ children }) => {
//     const { user, loading } = useContext();
//     const location = useLocation();

//     if (loading) {
//         return "loading";
//     }

//     if (user) {
//         return children;
//     }

//   else {
//     return (<Navigate state={location.pathname} to="/login"></Navigate>)
         
//   }
// };

// export default PrivateRoute;