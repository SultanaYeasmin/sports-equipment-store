import { useLoaderData } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import MyProduct from "../components/MyProduct";


const MyEquipmentList = () => {
    const { user } = useContext(AuthContext);
    console.log(user);
    const {photoURL, displayName, email} = user || {};
    const items = useLoaderData();
   
    const myList = items.filter((item)=> item.userEmail ===email)
       
    return (
        <div  className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-40'>
            {

             myList.map((product, idx)=><MyProduct product={product} key={idx}></MyProduct>)




            }
        </div>
    );
};

export default MyEquipmentList;
