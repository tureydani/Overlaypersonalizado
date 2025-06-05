import React from 'react';
import ReactDOM from 'react-dom/client';
import Overlay from './components/Overlay';
import Counter from './Counter';
import './style.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Overlay message="Cargando..." />
    <Counter />
  </React.StrictMode>
);