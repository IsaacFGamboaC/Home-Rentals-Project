import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="h-screen flex bg-gray-100">
      <div className="flex-1 flex flex-col ">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
