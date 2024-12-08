import { useLoaderData } from "react-router-dom";


const MyEquipmentList = () => {
    const data = useLoaderData();
    console.log(data)
    return (
        <div>
            MyEquipmentList
            MyEquipmentList
        </div>
    );
};

export default MyEquipmentList;
