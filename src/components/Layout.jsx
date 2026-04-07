import React from 'react';
import Footer from './Footer';

/**
 * Layout Component - Unified Global Layout with Footer
 *
 * Features:
 * - Consistent Footer with copyright and system status
 * - Transparent background to show global navy gradient
 * - Professional Glassmorphism 2.0 theme
 * - Header is now managed by Dashboard for sidebar toggle functionality
 */
const Layout = ({ children }) => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Main Content Area - Children handle their own header and scrolling */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
