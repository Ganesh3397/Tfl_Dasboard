import React from 'react';

const SecurityWrapper = ({ children, featureName = "Dashboard Feature", showWarning = true }) => {
  // MFA/OTP functionality has been completely removed from the TFL Monitoring Dashboard
  // All dashboard features are now directly accessible without additional verification
  // This component is kept for backward compatibility but provides no security restrictions
  console.log(`🔓 SecurityWrapper: MFA/OTP disabled - direct access granted to ${featureName}`);
  return <>{children}</>;
};

export default SecurityWrapper;
