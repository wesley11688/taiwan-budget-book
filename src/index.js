import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router';
// 導入訂製主題文件
import './theme.css';
import { Provider } from 'react-redux';
import store from './store';

// 黑鈦主題固定深色：在 <html> 加上 antd-mobile 認得的 data-prefers-color-scheme，
// 讓 DatePicker 彈窗、遮罩等內建元件也用深色（主題顏色寫在 theme.css）
document.documentElement.setAttribute('data-prefers-color-scheme', 'dark');

const root = ReactDOM.createRoot(document.getElementById('root'));
// RouterProvider 只看 router 這個 props，包在裡面的子元素不會渲染
root.render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
);
