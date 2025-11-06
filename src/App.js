import React from 'react';
import NbaSarGenerator from './components/NbaSarGenerator';
import DatabaseStatus from './components/DatabaseStatus';
import { DatabaseProvider } from './contexts/DatabaseContext';
import './App.css';

function App() {
  return (
    <DatabaseProvider>
      <div className="App">
        <NbaSarGenerator />
        <DatabaseStatus />
      </div>
    </DatabaseProvider>
  );
}

export default App;

