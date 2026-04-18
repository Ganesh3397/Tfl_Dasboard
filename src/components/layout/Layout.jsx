import React from 'react';
import Footer from './Footer';

/**
 * Layout Component - Unified Global Layout with Footer
 * * Fixes:
 * - Removed 'h-screen' to allow the page to expand based on content.
 * - Removed 'overflow-hidden' which was preventing the scrollbar from appearing.
 */
const Layout = ({ children }) => {
  return (
   
    <div className="min-h-screen flex flex-col bg-transparent">
      
      
      <div className="flex-1">
        {children}
      </div>

    
      <Footer />
    </div>
  );
};

export default Layout;