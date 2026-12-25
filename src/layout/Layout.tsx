import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToHash from './ScrollToHash';

export default function Layout() {
  return (
    <div className="min-h-screen">
      <ScrollToHash />
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}