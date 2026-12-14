import classNames from 'classnames';
import './index.scss';
import { useMemo } from 'react';

// 月度帳單裡「單日」的帳單卡片（目前是模板，資料先寫死）
const DailyBill = ({ date, billList }) => {
  const dayResult = useMemo(() => {
    // 支出
    const pay = billList
      .filter((item) => {
        return item.type === 'pay';
      })
      .reduce((a, b) => a + b.money, 0);
    // 收入
    const income = billList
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
  }, [billList]);
  return (
    <div className={classNames('dailyBill')}>
      <div className="header">
        <div className="dateIcon">
          <span className="date">{date}</span>
          <span className={classNames('arrow')}></span>
        </div>
        <div className="oneLineOverview">
          <div className="pay">
            <span className="type">支出</span>
            <span className="money">{dayResult.pay.toFixed(2)}</span>
          </div>
          <div className="income">
            <span className="type">收入</span>
            <span className="money">{dayResult.income.toFixed(2)}</span>
          </div>
          <div className="balance">
            <span className="money">{dayResult.balance.toFixed(2)}</span>
            <span className="type">結餘</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyBill;
