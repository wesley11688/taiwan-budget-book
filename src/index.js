import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router';
// 導入訂製主題文件
import './theme.css';
import { Provider } from 'react-redux';
import store from './store';

// 深色模式開關：目前先固定淺色（白色背景）
// 之後要跟著系統切換深色，把 false 改成 true 就好（深色配色已寫在 theme.css）
const FOLLOW_SYSTEM_DARK = false;

// 在 <html> 加上 antd-mobile 認得的 data-prefers-color-scheme
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const applyColorScheme = () => {
  const isDark = FOLLOW_SYSTEM_DARK && darkQuery.matches;
  document.documentElement.setAttribute(
    'data-prefers-color-scheme',
    isDark ? 'dark' : 'light',
  );
};
applyColorScheme();
// 使用者切換系統深淺色時立刻更新，不用重新整理
darkQuery.addEventListener('change', applyColorScheme);

const root = ReactDOM.createRoot(document.getElementById('root'));
// RouterProvider 只看 router 這個 props，包在裡面的子元素不會渲染
root.render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
);
