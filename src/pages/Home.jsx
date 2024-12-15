import React from 'react';
import Banner from '../components/Banner';
import Product from '../components/Product';
import Categories from '../components/Categories';
import Loader from '../components/Loader';
import { useLoaderData } from 'react-router-dom';
import Reviews from '../components/Reviews';
import WhyUS from '../components/WhyUS';
import { Fade } from 'react-awesome-reveal';

const Home = () => {
    const products = useLoaderData()
    return (
        <div className='container mx-auto'>
          
            <Banner></Banner>
            <Fade direction='down' triggerOnce={true}>

            <p className='text-2xl text-center font-extrabold mt-20'>
                Our Products
            </p>
            </Fade>
            <Fade direction='up' triggerOnce={true}>
            <p className='text-base text-center font-normal mb-10'>
                Buy a wide range of sports items from EquiSports!
            </p>
            </Fade>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-2'>
            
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