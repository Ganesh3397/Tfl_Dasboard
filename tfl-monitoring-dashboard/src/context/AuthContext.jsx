import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
  role: null,
  permissions: [],
  mfaVerified: false,
  sessionTimeout: null,
  loginAttempts: 0,
  lastActivity: new Date(),
  ipWhitelisted: false,
  auditLog: []
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        role: action.payload.role,
        permissions: action.payload.permissions,
        mfaVerified: action.payload.mfaVerified || false,
        ipWhitelisted: action.payload.ipWhitelisted || false,
        loading: false,
        error: null,
        loginAttempts: 0,
        lastActivity: new Date(),
        sessionTimeout: new Date(Date.now() + 30 * 60 * 1000) // 30 minutes
      };
    
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload.error,
        loginAttempts: state.loginAttempts + 1,
        isAuthenticated: false,
        user: null,
        role: null,
        permissions: []
      };
    
    case 'MFA_VERIFY':
      return {
        ...state,
        mfaVerified: true,
        error: null
      };
    
    case 'LOGOUT':
      return {
        ...initialState,
        auditLog: [...state.auditLog, {
          timestamp: new Date(),
          action: 'LOGOUT',
          user: state.user?.email || 'unknown',
          ip: action.payload.ip || 'unknown'
        }]
      };
    
    case 'SESSION_TIMEOUT':
      return {
        ...initialState,
        auditLog: [...state.auditLog, {
          timestamp: new Date(),
          action: 'SESSION_TIMEOUT',
          user: state.user?.email || 'unknown',
          ip: action.payload.ip || 'unknown'
        }]
      };
    
    case 'UPDATE_ACTIVITY':
      return {
        ...state,
        lastActivity: new Date(),
        sessionTimeout: new Date(Date.now() + 30 * 60 * 1000)
      };
    
    case 'ADD_AUDIT_LOG':
      return {
        ...state,
        auditLog: [...state.auditLog, action.payload]
      };
    
    case 'UPDATE_PERMISSIONS':
      return {
        ...state,
        permissions: action.payload
      };
    
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check session timeout
  useEffect(() => {
    const checkSession = setInterval(() => {
      if (state.isAuthenticated && state.sessionTimeout) {
        if (new Date() > state.sessionTimeout) {
          dispatch({ 
            type: 'SESSION_TIMEOUT', 
            payload: { ip: 'session-timeout' } 
          });
        }
      }
    }, 60000); // Check every minute

    return () => clearInterval(checkSession);
  }, [state.isAuthenticated, state.sessionTimeout]);

  const login = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API call
      const response = await mockLoginAPI(credentials);
      
      if (response.success) {
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: response.user,
            role: response.role,
            permissions: response.permissions,
            mfaVerified: response.mfaVerified,
            ipWhitelisted: response.ipWhitelisted
          }
        });
        
        // Add audit log
        dispatch({
          type: 'ADD_AUDIT_LOG',
          payload: {
            timestamp: new Date(),
            action: 'LOGIN',
            user: response.user.email,
            ip: credentials.ip || 'unknown',
            status: 'SUCCESS'
          }
        });
        
        return { success: true, mfaRequired: response.mfaRequired };
      } else {
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: { error: response.error }
        });
        return { success: false, error: response.error };
      }
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: { error: 'Login failed. Please try again.' }
      });
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const verifyMFA = async (mfaCode) => {
    try {
      // Simulate MFA verification
      const response = await mockMFAVerification(mfaCode);
      
      if (response.success) {
        dispatch({ type: 'MFA_VERIFY' });
        
        dispatch({
          type: 'ADD_AUDIT_LOG',
          payload: {
            timestamp: new Date(),
            action: 'MFA_VERIFY',
            user: state.user?.email || 'unknown',
            ip: 'unknown',
            status: 'SUCCESS'
          }
        });
        
        return { success: true };
      } else {
        return { success: false, error: 'Invalid MFA code' };
      }
    } catch (error) {
      return { success: false, error: 'MFA verification failed' };
    }
  };

  const logout = () => {
    dispatch({ 
      type: 'LOGOUT', 
      payload: { ip: 'logout' } 
    });
  };

  const updateActivity = () => {
    if (state.isAuthenticated) {
      dispatch({ type: 'UPDATE_ACTIVITY' });
    }
  };

  const hasPermission = (permission) => {
    return state.permissions.includes(permission) || state.role === 'admin';
  };

  const addAuditLog = (action, resource, status = 'SUCCESS') => {
    dispatch({
      type: 'ADD_AUDIT_LOG',
      payload: {
        timestamp: new Date(),
        action,
        user: state.user?.email || 'unknown',
        resource,
        ip: 'unknown',
        status
      }
    });
  };

  const value = {
    ...state,
    login,
    logout,
    verifyMFA,
    updateActivity,
    hasPermission,
    addAuditLog
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Mock API functions (replace with real API calls)
const mockLoginAPI = async (credentials) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock user database
  const users = {
    'ganesh@tfl.com': {
      user: { id: 1, email: 'ganesh@tfl.com', name: 'Admin User' },
      role: 'admin',
      permissions: ['read', 'write', 'delete', 'audit', 'admin'],
      mfaVerified: false,
      mfaRequired: true,
      ipWhitelisted: true
    },
    'admin@tfl.com': {
      user: { id: 2, email: 'admin@tfl.com', name: 'Admin User' },
      role: 'admin',
      permissions: ['read', 'write', 'delete', 'audit', 'admin'],
      mfaVerified: false,
      mfaRequired: true,
      ipWhitelisted: true
    },
    'operator@tfl.com': {
      user: { id: 3, email: 'operator@tfl.com', name: 'Operator User' },
      role: 'operator',
      permissions: ['read', 'write'],
      mfaVerified: false,
      mfaRequired: true,
      ipWhitelisted: true
    },
    'viewer@tfl.com': {
      user: { id: 4, email: 'viewer@tfl.com', name: 'Viewer User' },
      role: 'viewer',
      permissions: ['read'],
      mfaVerified: false,
      mfaRequired: false,
      ipWhitelisted: false
    }
  };

  const user = users[credentials.email];
  
  if (!user || credentials.password !== 'password123') {
    return { success: false, error: 'Invalid credentials' };
  }

  return {
    success: true,
    ...user,
    mfaRequired: user.mfaRequired
  };
};

const mockMFAVerification = async (mfaCode) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (mfaCode === '123456') {
    return { success: true };
  }
  
  return { success: false, error: 'Invalid MFA code' };
};
