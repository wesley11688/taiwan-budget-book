// 新增一筆帳單（記一筆）：目前是課程提供的靜態模板
// 跟課程不同的地方：
// 1. 課程從 'react-router-dom' 引入 useNavigate，React Router v7 起合併成 'react-router'（這裡是 v8）
// 2. 課程資料夾拼成 '@/contants'，這裡用正確的 '@/constants'
// 3. 文字改成台灣用語，金額符號用 $
import { Button, DatePicker, Input, NavBar } from 'antd-mobile';
import Icon from '@/components/Icon';
import './index.scss';
import classNames from 'classnames';
import { billListData } from '@/constants';
import { useNavigate } from 'react-router';

const New = () => {
  const navigate = useNavigate();
  return (
    <div className="keepAccounts">
      <NavBar className="nav" onBack={() => navigate(-1)}>
        記一筆
      </NavBar>

      <div className="header">
        <div className="kaType">
          <Button shape="rounded" className={classNames('selected')}>
            支出
          </Button>
          <Button className={classNames('')} shape="rounded">
            收入
          </Button>
        </div>

        <div className="kaFormWrapper">
          <div className="kaForm">
            <div className="date">
              <Icon type="calendar" className="icon" />
              <span className="text">{'今天'}</span>
              <DatePicker
                className="kaDate"
                title="記帳日期"
                max={new Date()}
              />
            </div>
            <div className="kaInput">
              <Input className="input" placeholder="0.00" type="number" />
              <span className="iconYuan">$</span>
            </div>
          </div>
        </div>
      </div>

      <div className="kaTypeList">
        {billListData['pay'].map((item) => {
          return (
            <div className="kaType" key={item.type}>
              <div className="title">{item.name}</div>
              <div className="list">
                {item.list.map((item) => {
                  return (
                    <div className={classNames('item', '')} key={item.type}>
                      <div className="icon">
                        <Icon type={item.type} />
                      </div>
                      <div className="text">{item.name}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="btns">
        <Button className="btn save">儲 存</Button>
      </div>
    </div>
  );
};

export default New;
