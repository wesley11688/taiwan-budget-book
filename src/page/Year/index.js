// 年度帳單（課程沒有實作，只有佔位文字；這裡照月度帳單的做法自己完成）
// 1. 資料一樣從 Redux 取 billList，用 useMemo + _.groupBy 分組：先挑出選到的那一年，再按月分組
// 2. 統計跟月度帳單同一套：filter 挑出支出或收入，reduce 加總；支出的 money 是負數，結餘直接相加
// 3. 頂部統計卡：點年份打開 DatePicker，precision="year" 只選到年
// 4. 每月收支長條圖：純 CSS 畫，不裝圖表套件；長條高度 = 該月金額 / 12 個月裡最大的金額
// 5. 支出分類排行：按 useFor 分組加總，由大到小排，名稱查 billTypeToName
// 6. 每月明細：只列有帳單的月份，由新到舊
import { NavBar, DatePicker } from 'antd-mobile';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import classNames from 'classnames';
import _ from 'lodash';
import dayjs from 'dayjs';
import Icon from '@/components/Icon';
import { billTypeToName } from '@/constants';
import './index.scss';

// 一組帳單算出支出、收入、結餘（月度帳單也是這樣算）
const getResult = (list) => {
  const pay = list
    .filter((item) => item.type === 'pay')
    .reduce((a, b) => a + b.money, 0);
  const income = list
    .filter((item) => item.type === 'income')
    .reduce((a, b) => a + b.money, 0);
  return { pay, income, balance: pay + income };
};

const Year = () => {
  const billList = useSelector((state) => state.billstore.billList);

  // 選到的年份：預設今年；DatePicker 給的是 Date 物件，存年份數字比較好比對
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [visible, setVisible] = useState(false);

  // 這一年的帳單：日期無效（例如空字串）的資料 dayjs 判斷不了年份，先排除
  const yearList = useMemo(() => {
    return billList.filter((item) => {
      const date = dayjs(item.date);
      return date.isValid() && date.year() === year;
    });
  }, [billList, year]);

  // 全年統計
  const yearResult = useMemo(() => getResult(yearList), [yearList]);

  // 按月分組：key 是 1～12（dayjs 的 month() 從 0 開始，所以 +1）
  const monthGroup = useMemo(() => {
    return _.groupBy(yearList, (item) => dayjs(item.date).month() + 1);
  }, [yearList]);

  // 12 個月的統計（沒帳單的月份也要有，長條圖才會是完整 12 根）
  const months = useMemo(() => {
    return _.range(1, 13).map((month) => ({
      month,
      count: (monthGroup[month] ?? []).length,
      ...getResult(monthGroup[month] ?? []),
    }));
  }, [monthGroup]);

  // 長條圖的比例基準：12 個月裡最大的支出或收入（支出是負數，取絕對值）
  // 全年都沒資料時 max 是 0，給 1 避免除以 0
  const maxAmount = Math.max(
    1,
    ...months.map((item) => Math.max(-item.pay, item.income)),
  );

  // 支出分類排行：按 useFor 分組，各組加總後由大到小排（支出是負數，所以由小到大排）
  const payRank = useMemo(() => {
    const payList = yearList.filter((item) => item.type === 'pay');
    const group = _.groupBy(payList, (item) => item.useFor);
    const rank = Object.keys(group).map((useFor) => ({
      useFor,
      money: group[useFor].reduce((a, b) => a + b.money, 0),
    }));
    return _.orderBy(rank, 'money', 'asc').filter((item) => item.money !== 0);
  }, [yearList]);

  // 有帳單的月份，由新到舊
  const monthCards = months.filter((item) => item.count > 0).reverse();

  const onConfirm = (date) => {
    setYear(date.getFullYear());
    setVisible(false);
  };

  return (
    <div className="yearlyBill">
      <NavBar className="nav" backArrow={false}>
        年度收支
      </NavBar>
      <div className="content">
        {/* 頂部統計卡 */}
        <div className="header">
          <div className="date" onClick={() => setVisible(true)}>
            <span className="text">{year} 年帳單</span>
            <span className={classNames('arrow', visible && 'expand')}></span>
          </div>
          <div className="overview">
            <div className="item balance">
              <span className="money">{yearResult.balance.toFixed(2)}</span>
              <span className="type">年度結餘</span>
            </div>
            <div className="item pay">
              <span className="money">{yearResult.pay.toFixed(2)}</span>
              <span className="type">支出</span>
            </div>
            <div className="item income">
              <span className="money">{yearResult.income.toFixed(2)}</span>
              <span className="type">收入</span>
            </div>
          </div>
        </div>
        {/* 年份選擇器：放在 .date 外面，避免事件冒泡又把它打開（記一筆頁踩過的坑） */}
        <DatePicker
          title="選擇年份"
          precision="year"
          visible={visible}
          value={new Date(year, 0, 1)}
          onClose={() => setVisible(false)}
          onConfirm={onConfirm}
          max={new Date()}
        />

        {/* 每月收支長條圖 */}
        <div className="card chart">
          <div className="cardTitle">
            <span>每月收支</span>
            <span className="legend">
              <i className="dot pay"></i>支出
              <i className="dot income"></i>收入
            </span>
          </div>
          <div className="bars">
            {months.map((item) => (
              <div className="barGroup" key={item.month}>
                <div className="barWrap">
                  {/* 高度用百分比：該月金額 / 最大金額 */}
                  <div
                    className="bar pay"
                    style={{ height: `${(-item.pay / maxAmount) * 100}%` }}
                  ></div>
                  <div
                    className="bar income"
                    style={{ height: `${(item.income / maxAmount) * 100}%` }}
                  ></div>
                </div>
                <span className="label">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 支出分類排行 */}
        <div className="card rank">
          <div className="cardTitle">
            <span>支出分類排行</span>
          </div>
          {payRank.length === 0 && <div className="empty">這一年還沒有支出</div>}
          {payRank.map((item) => {
            // 占全年支出的百分比（兩個都是負數，相除是正的）
            const percent = (item.money / yearResult.pay) * 100;
            return (
              <div className="rankItem" key={item.useFor}>
                <div className="icon">
                  <Icon type={item.useFor} />
                </div>
                <div className="detail">
                  <div className="row">
                    {/* 查不到名稱的舊資料（例如 useFor 是空字串）顯示「未分類」 */}
                    <span className="name">
                      {billTypeToName[item.useFor] ?? '未分類'}
                    </span>
                    <span className="money">{item.money.toFixed(2)}</span>
                  </div>
                  <div className="row">
                    <div className="progress">
                      <div
                        className="progressBar"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                    <span className="percent">{percent.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 每月明細 */}
        {monthCards.map((item) => (
          <div className="card monthItem" key={item.month}>
            <div className="monthTitle">
              <span className="month">{item.month} 月</span>
              <span className="count">{item.count} 筆</span>
            </div>
            <div className="oneLineOverview">
              <div className="pay">
                <span className="type">支出</span>
                <span className="money">{item.pay.toFixed(2)}</span>
              </div>
              <div className="income">
                <span className="type">收入</span>
                <span className="money">{item.income.toFixed(2)}</span>
              </div>
              <div className="balance">
                <span className="money">{item.balance.toFixed(2)}</span>
                <span className="type">結餘</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Year;
