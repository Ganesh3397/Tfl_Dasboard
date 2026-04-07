import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full backdrop-blur-xl bg-[#020617]/70 text-white border-t border-white/10">
      <div className="py-2 flex items-center justify-center gap-4 text-center">
        {/* System Status */}
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
          <span className="text-xs font-medium text-gray-400"></span>
        </div>
        
        {/* Divider */}
        <div className="w-px h-3 bg-white/20"></div>
        
        {/* Copyright */}
        <div className="text-xs text-gray-500">
          © 2026 Trust Fintech Limited
        </div>
      </div>
    </footer>
  );
};

export default Footer;
