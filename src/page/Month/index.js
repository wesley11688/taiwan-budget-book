import { NavBar, DatePicker } from 'antd-mobile';
import './index.scss';

import { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useSelector } from 'react-redux';
import _ from 'lodash';
import dayjs from 'dayjs';
import DailyBill from './components/DayBill';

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
  // 目前選到的那個月的帳單列表
  const [currentMonthList, setCurrentMonthList] = useState([]);
  // 依當月帳單算出支出、收入、結餘
  const monthResult = useMemo(() => {
    // 支出
    const pay = currentMonthList
      .filter((item) => {
        return item.type === 'pay';
      })
      .reduce((a, b) => a + b.money, 0);
    // 收入
    const income = currentMonthList
      .filter((item) => {
        return item.type === 'income';
      })
      .reduce((a, b) => a + b.money, 0);
    // 結餘：支出的 money 本身是負數，所以用加的
    const balance = income + pay;
    return {
      pay,
      income,
      balance,
    };
  }, [currentMonthList]);
  // 當月帳單列表：一進頁面先取出這個月的帳單
  // 依賴寫 monthGroup：帳單是非同步抓回來的，資料到了 monthGroup 會變，要再取一次
  useEffect(() => {
    const nowDate = dayjs().format('YYYY-MM');
    setCurrentMonthList(monthGroup[nowDate] ?? []);
  }, [monthGroup]);
  // 確認回調
  const onConfirm = (date) => {
    const formatDate = dayjs(date).format('YYYY-MM');
    console.log(formatDate);
    console.log(date);
    setVisible(false);
    setCurrentDate(date);
    // 沒有帳單的月份 monthGroup[formatDate] 是 undefined，用 ?? [] 改成空陣列
    setCurrentMonthList(monthGroup[formatDate] ?? []);
  };

  // 當月帳單再按「日」分組（Hook 要寫在元件最外層，不能放在 onConfirm 裡）
  const dayGroup = useMemo(() => {
    const groupData = _.groupBy(currentMonthList, (item) => {
      return dayjs(item.date).format('YYYY-MM-DD');
    });
    const keys = Object.keys(groupData);
    return { groupData, keys };
  }, [currentMonthList]);
  console.log(dayGroup);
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
          {/* 統計區域（結餘放大當主角，排版位置寫在 index.scss 的 grid） */}
          <div className="twoLineOverview">
            <div className="item pay">
              <span className="money">{monthResult.pay.toFixed(2)}</span>
              <span className="type">支出</span>
            </div>
            <div className="item income">
              <span className="money">{monthResult.income.toFixed(2)}</span>
              <span className="type">收入</span>
            </div>
            <div className="item balance">
              <span className="money">{monthResult.balance.toFixed(2)}</span>
              <span className="type">本月結餘</span>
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
        {/* 單日帳單列表 */}
        {dayGroup.keys.map((key) => {
          return (
            <DailyBill
              key={key}
              date={key}
              billList={dayGroup.groupData[key]}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Month;
