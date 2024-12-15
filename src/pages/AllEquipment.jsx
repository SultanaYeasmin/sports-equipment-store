import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router-dom";
// import Equipment from "../components/Equipment";
import { Link } from "react-router-dom";
import { FaSortAmountDownAlt, FaSortAmountUp } from "react-icons/fa";

const AllEquipment = () => {
    const allEquipments = useLoaderData();
    const [equipments, setEquips] = useState(allEquipments)

     // console.log(equipments);

    const handleSort = () => {
        const sortedData = [...equipments]
        sortedData.sort(function (a, b) { return a.price - b.price });
        setEquips(sortedData);
    }
    const handleSort1 = () => {
        const sortedData = [...equipments];
        sortedData.sort(function (a, b) { return b.price - a.price });
        setEquips(sortedData);
    }

    return (
        <div className="container mx-auto px-5">
            <Helmet> <title>All Equipment | EquiSports</title></Helmet>
            <div className="flex flex-col md:flex-row justify-end md:gap-10 mb-10 px-5">
                <div className="flex justify-center">
                    <button onClick={handleSort1} className="btn btn-primary mt-10 flex">
                        <FaSortAmountDownAlt />Sort Price (descending)</button>
                </div>
                <div className="flex justify-center">
                    <button onClick={handleSort} className="btn btn-primary mt-10 flex">
                        <FaSortAmountUp />Sort Price (ascending)</button>
                </div>
            </div>
            <div className="overflow-x-auto pb-10">
                <table className="table table-xs">
                    <thead>
                        <tr>
                            <th>Sl#</th>
                            <th>Name</th>
                            <th className="hidden lg:table-cell">Category Name</th>
                            <th className="hidden lg:table-cell">Sample</th>
                            <th>Available</th>
                            <th>$ Price</th>
                            <th className="hidden lg:table-cell">Rating</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            equipments.map((equipment, idx) =>
                                //  <Equipment key={idx} equipment={equipment}></Equipment>

                                <tr key={equipment._id}>
                                    <th>{idx + 1}</th>
                                    <td>{equipment.itemName}</td>
                                    <td className="hidden lg:table-cell">{equipment.categoryName}</td>
                                    <td className="hidden lg:table-cell"><img src={equipment.photo} alt="" className="w-10 h-8 rounded-md" /></td>
                                    <td>{(equipment.stockQuantity > 0) ? "yes" : "no"}</td>

                                    <td className="">
                                        {equipment.price}
                                    </td>

                                     <td className="hidden lg:table-cell">
                                        {equipment.rating}

                                        <div className="rating rating-xs rating-half">
                                            <div className="rating rating-xs rating-half">
                                                <input type="radio" name="rating-10" className="rating-hidden" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-1 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-2 bg-green-500" />
                                                <input
                                                    type="radio"
                                                    name="rating-10"
                                                    className="mask mask-star-2 mask-half-1 bg-green-500"
                                                />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-2 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-1 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-2 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-1 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-2 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-1 bg-green-500" />
                                                <input type="radio" name="rating-10" className="mask mask-star-2 mask-half-2 bg-green-500" defaultChecked />
                                            </div>
                                        </div>
                                    </td> 
                                    <td>
                                        <Link to={`/details/${equipment._id}`}>
                                            <button className="btn text-slate-500 text-xs btn-outline btn-sm btn-primary">View details</button>
                                        </Link>
                                    </td>
                                </tr>


                            )
                        }
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default AllEquipment;

// image: "https://i.ibb.co.com/VphdZYG/Pro-Cricket-Bat.jpg",
// itemName: "Pro Cricket Bat",
// categoryName: "Sports Equipment",
// description: "High-quality cricket bat designed for professional-level performance.",
// price: 120.99,
// rating: 4.8,
// customization: "Extra grip, Hit paper included",
// processingTime: "3-5 business days",
// stockStatus: 25,
// userEmail: "john.doe@example.com",
// userName: "John Doe"
// },