import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#055b65] text-white px-4 py-3 shadow-md">
      <div className="flex items-center justify-center gap-4 text-center">
        {/* System Status */}
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
          <span className="text-xs font-medium text-white/70">System Operational</span>
        </div>
        
        {/* Divider */}
        <div className="w-px h-4 bg-white/30"></div>
        
        {/* Copyright */}
        <div className="text-xs text-white/80 font-medium">
          © 2026 Trust Fintech Limited
        </div>
      </div>
    </footer>
  );
};

export default Footer;
