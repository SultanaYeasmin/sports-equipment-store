import React from 'react';
import Banner from '../components/Banner';
import Product from '../components/Product';
import Categories from '../components/Categories';
import Loader from '../components/Loader';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
         <Product></Product>
         <Categories></Categories>
       
        </div>
    );
};

export default Home;