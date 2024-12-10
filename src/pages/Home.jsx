import React from 'react';
import Banner from '../components/Banner';
import Product from '../components/Product';
import Categories from '../components/Categories';
import Loader from '../components/Loader';
import { useLoaderData } from 'react-router-dom';
import Reviews from '../components/Reviews';
import WhyUS from '../components/WhyUS';

const Home = () => {
    const products = useLoaderData()
    return (
        <div className='container mx-auto'>
            
            <Banner></Banner>
            <p className='text-2xl text-center font-extrabold'>
            Our Products
            </p>
            <p className='text-md text-center font-normal mb-10'>
           Buy a wide range of sports items from EquiSports!
            </p>
          
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          
           {
                products.map((product, idx) => <Product key={idx} product={product}></Product>)
            }
        
           </div>
         <Categories></Categories>
         <Reviews></Reviews>
       <WhyUS></WhyUS>
       
        </div>
    );
};

export default Home;