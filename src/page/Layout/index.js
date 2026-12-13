import { Outlet } from 'react-router';

const Layout = () => {
  return (
    <div>
      <Outlet></Outlet>
      我是Layout
    </div>
  );
};

export default Layout;
