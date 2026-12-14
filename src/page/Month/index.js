import { NavBar, DatePicker } from 'antd-mobile';
import './index.scss';

import { useMemo, useState } from 'react';
import classNames from 'classnames';
import { useSelector } from 'react-redux';
import _ from 'lodash';
import dayjs from 'dayjs';

const Month = () => {
  const billList = useSelector((state) => state.billstore.billList);
  const monthGroup = useMemo(() => {
    return _.groupBy(billList, (item) => {
      return dayjs(item.date).format('YYYY-MM');
    });
  }, [billList]);
  console.log(monthGroup);
  const [visible, setVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState(() => {
    return new Date();
  });

  const onConfirm = (date) => {
    console.log(date);
    setVisible(false);
    setCurrentDate(date);
  };
  return (
    <div className="monthlyBill">
      <NavBar className="nav" backArrow={false}>
        月度收支
      </NavBar>
      <div className="content">
        <div className="header">
          {/* 時間切換區域 */}
          <div className="date" onClick={() => setVisible(!visible)}>
            <span className="text">
              {currentDate.getFullYear()} | {currentDate.getMonth() + 1}月帳單
            </span>
            <span className={classNames('arrow', visible && 'expand')}></span>
          </div>
          {/* 統計區域 */}
          <div className="twoLineOverview">
            <div className="item">
              <span className="money">{100}</span>
              <span className="type">支出</span>
            </div>
            <div className="item">
              <span className="money">{200}</span>
              <span className="type">收入</span>
            </div>
            <div className="item">
              <span className="money">{200}</span>
              <span className="type">結餘</span>
            </div>
          </div>
          {/* 時間選擇器 */}
          <DatePicker
            className="kaDate"
            title="記帳日期"
            precision="month"
            visible={visible}
            onCancel={() => {
              setVisible(!visible);
            }}
            onConfirm={onConfirm}
            max={new Date()}
          />
        </div>
      </div>
    </div>
  );
};

export default Month;
