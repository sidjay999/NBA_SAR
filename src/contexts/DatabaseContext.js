import React, { createContext, useContext, useEffect, useState } from 'react';
import { connectToDatabase, closeConnection } from '../config/db';

export const DatabaseContext = createContext({
  isConnected: false,
  error: null,
  initializeDb: async () => {},
  closeConnection: async () => {}
});

export const DatabaseProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState(null);

  const initializeDb = async () => {
    try {
      await connectToDatabase();
      setIsConnected(true);
      setError(null);
    } catch (err) {
      console.error('Database connection error:', err);
      setError(err.message || 'Failed to connect to database');
      setIsConnected(false);
    }
  };

  const handleCloseConnection = async () => {
    try {
      await closeConnection();
      setIsConnected(false);
    } catch (err) {
      console.error('Error closing connection:', err);
      setError(err.message || 'Error closing database connection');
    }
  };

  // Initialize connection when component mounts
  useEffect(() => {
    initializeDb();
    
    // Cleanup on unmount
    return () => {
      handleCloseConnection();
    };
  }, []);

  return (
    <DatabaseContext.Provider
      value={{
        isConnected,
        error,
        initializeDb,
        closeConnection: handleCloseConnection
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
};
