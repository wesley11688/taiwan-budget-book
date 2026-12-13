import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router';

const root = ReactDOM.createRoot(document.getElementById('root'));
// RouterProvider 只看 router 這個 props，包在裡面的子元素不會渲染
root.render(<RouterProvider router={router} />);
