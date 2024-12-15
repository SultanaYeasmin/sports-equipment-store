import { useLoaderData } from "react-router-dom";

import { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import MyProduct from "../components/MyProduct";


const MyEquipmentList = () => {
    const items = useLoaderData();
    const [allItems, setAllItems] = useState(items);
    const { user } = useContext(AuthContext);
     // console.log(user);
    const { photoURL, displayName, email } = user || {};


    const myList = allItems.filter((item) => item.userEmail === email)

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 py-10'>
            {
                myList.map((product, idx) => <MyProduct
                    allItems={allItems}
                    setAllItems={setAllItems}
                    product={product}
                    key={idx}>
                        
                </MyProduct>)
            }
        </div>
    );
};

export default MyEquipmentList;
