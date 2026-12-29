import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

const espelhoScript = document.createElement('script');
espelhoScript.src = '/espelho.js?v=10';
document.body.appendChild(espelhoScript);



