import React, { useEffect, useState } from 'react';
import { useDatabase } from '../contexts/DatabaseContext';

const DatabaseStatus = () => {
  const { isConnected, error } = useDatabase();
  const [status, setStatus] = useState('Connecting...');

  useEffect(() => {
    if (isConnected) {
      setStatus('✅ Connected to MongoDB');
    } else if (error) {
      setStatus(`❌ Error: ${error}`);
    } else {
      setStatus('🔌 Connecting to database...');
    }
  }, [isConnected, error]);

  return (
    <div className="fixed bottom-4 right-4 bg-white p-3 rounded-lg shadow-md text-sm">
      <div className="flex items-center space-x-2">
        <span className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : error ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
        <span>{status}</span>
      </div>
    </div>
  );
};

export default DatabaseStatus;
