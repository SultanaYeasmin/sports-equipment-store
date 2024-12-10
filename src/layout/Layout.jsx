
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className=''>
            <Navbar></Navbar>
            <div className='bg-slate-200'>
                <div className='container mx-auto'>

                    <Outlet></Outlet>

                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Layout;