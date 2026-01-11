import { Navbar } from './Navbar';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';

export const MainLayout = ({ children }) => {
    return (
        <>
            <Navbar />
            <CartDrawer />
            <main className="min-h-screen pt-24">{children}</main>
            <Footer />
        </>
    )
}
