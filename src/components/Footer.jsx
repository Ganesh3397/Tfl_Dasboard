import React from 'react';

const Footer = ({ className = '' }) => {
  return (
    <footer className={`w-full bg-white text-gray-600 px-4 py-3 ${className}`}>
      <div className="flex items-center justify-center gap-4 text-center">
        {/* Divider */}
        <div className="w-px h-4 bg-slate-300"></div>
        
        {/* Copyright */} 
        <div className="text-xs text-gray-600 font-medium">
          © 2026,Trust Fintech Limited
        </div>
      </div>
    </footer>
  );
};

export default Footer;
