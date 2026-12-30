import React from 'react';
import { Outlet } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import QuickViewModal from '../modals/QuickViewModal';
import SearchModal from '../modals/SearchModal';
import AccountDrawer from '../modals/AccountDrawer';
import ToastContainer from '../common/ToastContainer';
import ScrollToTop from '../common/ScrollToTop';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso paper-texture">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
      <QuickViewModal />
      <SearchModal />
      <AccountDrawer />
      <ToastContainer />
    </div>
  );
}
