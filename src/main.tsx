import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { TodoProvider } from './context/TodoContext';
import { CartProvider } from './context/CartContext';
import { Toaster } from "@/components/ui/toaster";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <TodoProvider>
        <CartProvider>
          <App />
          <Toaster />
        </CartProvider>
      </TodoProvider>
    </BrowserRouter>
  </React.StrictMode>,
);