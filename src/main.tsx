import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { AirtableProvider } from './context/AirtableContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AirtableProvider>
        <App />
      </AirtableProvider>
    </BrowserRouter>
  </StrictMode>,
);
