import React from 'react';

const MFAVerification = ({ isOpen, onClose }) => {
  // MFA/OTP functionality has been completely removed from the TFL Monitoring Dashboard
  // Users now have direct access to all dashboard features without additional verification
  // This component is kept for backward compatibility but renders nothing
  console.log('🔓 MFAVerification: MFA/OTP disabled - direct dashboard access enabled');
  
  if (!isOpen) return null;
  return null;
};

export default MFAVerification;
