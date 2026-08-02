import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { OwnerProvider } from './context/OwnerContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OwnerProvider>
      <App />
    </OwnerProvider>
  </StrictMode>,
);
