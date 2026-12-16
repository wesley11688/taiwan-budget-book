import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router';
// 導入訂製主題文件
import './theme.css';
import { Provider } from 'react-redux';
import store from './store';
import { unstableSetRender } from 'antd-mobile';

// antd-mobile v5 只支援 React 16～18：Toast.show、Dialog.confirm 這類「用函式叫出來」的元件，
// 內部用 ReactDOM.render／unmountComponentAtNode 自己渲染，這兩個在 React 19 已被刪除，
// 會報 unmountComponentAtNode is not a function。
// 用官方提供的 unstableSetRender 改成 React 19 的 createRoot（寫在 JSX 裡的元件不受影響）
unstableSetRender((node, container) => {
  container._reactRoot ||= ReactDOM.createRoot(container);
  const root = container._reactRoot;
  root.render(node);
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    root.unmount();
  };
});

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
