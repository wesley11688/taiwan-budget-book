import { Outlet, useNavigate } from 'react-router';
import { TabBar } from 'antd-mobile';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getBillList } from '@/store/module/billstore';
import {
  BillOutline,
  CalculatorOutline,
  AddCircleOutline,
} from 'antd-mobile-icons';
import './index.scss';

// 底部 TabBar 的三個分頁：key 先寫成路由網址，下一集用它切換路由
const tabs = [
  { key: '/month', title: '月度帳單', icon: <BillOutline /> },
  { key: '/new', title: '記帳', icon: <AddCircleOutline /> },
  { key: '/year', title: '年度帳單', icon: <CalculatorOutline /> },
];

const Layout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // 加了 [dispatch]：只在 Layout 第一次掛載時抓一次帳單（dispatch 不會變，之後不會再執行）
  useEffect(() => {
    dispatch(getBillList());
  }, [dispatch]);
  const switchRoute = (path) => {
    console.log(path);
    navigate(path);
  };
  return (
    <div className="layout">
      {/* 二級路由出口：月度、年度帳單顯示在這裡 */}
      <div className="container">
        <Outlet />
      </div>
      <div className="footer">
        <TabBar onChange={switchRoute}>
          {tabs.map((item) => (
            <TabBar.Item key={item.key} icon={item.icon} title={item.title} />
          ))}
        </TabBar>
      </div>
    </div>
  );
};

export default Layout;
