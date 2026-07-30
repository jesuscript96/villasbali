import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { BaserowProvider } from './context/BaserowContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <BaserowProvider>
        <App />
      </BaserowProvider>
    </BrowserRouter>
  </StrictMode>,
);
