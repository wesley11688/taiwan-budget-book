// 創建路由實例綁定 path element
import { createBrowserRouter } from 'react-router';
import Layout from '@/page/Layout';
import New from '@/page/New';
import Year from '@/page/Year';
import Month from '@/page/Month';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/month', element: <Month /> },
      { path: '/year', element: <Year /> },
    ],
  },
  { path: '/new', element: <New /> },
]);

export default router;
