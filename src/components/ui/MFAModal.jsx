import React from 'react';

const MFAModal = ({ isOpen, onClose, onMFAVerified }) => {
  // MFA/OTP functionality has been completely removed from the TFL Monitoring Dashboard
  // Users now have direct access to the dashboard after successful login
  // This component is kept for backward compatibility but renders nothing
  console.log('🔓 MFAModal: MFA/OTP disabled - direct dashboard access enabled');
  return null;
};

export default MFAModal;
