import { Outlet } from 'react-router';
import { Button } from 'antd-mobile';
const Layout = () => {
  return (
    <div>
      <Outlet></Outlet>
      我是Layout
      <Button color="primary">點我</Button>
    </div>
  );
};

export default Layout;
