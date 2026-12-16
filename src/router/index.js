// 創建路由實例綁定 path element
// 課程用 createBrowserRouter（網址像 /month）；部署到 GitHub Pages 改成 createHashRouter（網址像 /#/month）：
// GitHub Pages 只會送出靜態檔，在 /month 重新整理時找不到這個檔案會回 404；
// hash（# 後面）不會送到伺服器，永遠拿到 index.html，再由 React Router 看 # 後面決定畫面
import { createHashRouter, Navigate } from 'react-router';
import Layout from '@/page/Layout';
import New from '@/page/New';
import Year from '@/page/Year';
import Month from '@/page/Month';

const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      // index 路由：網址剛好是 / 時顯示的子路由（課程沒寫，首頁會只剩 TabBar 一片空白）
      // 用 <Navigate replace> 轉到 /month；replace 讓上一頁不會又回到 / 再被轉一次
      { index: true, element: <Navigate to="/month" replace /> },
      { path: '/month', element: <Month /> },
      { path: '/year', element: <Year /> },
    ],
  },
  { path: '/new', element: <New /> },
]);

export default router;
