
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Nav from './Nav';

const Root = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Nav></Nav>
            <main className="flex-1">
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default Root;