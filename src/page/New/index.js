// 新增一筆帳單（記一筆）：目前是課程提供的靜態模板
// 跟課程不同的地方：
// 1. 課程從 'react-router-dom' 引入 useNavigate，React Router v7 起合併成 'react-router'（這裡是 v8）
// 2. 課程資料夾拼成 '@/contants'，這裡用正確的 '@/constants'
// 3. 文字改成台灣用語，金額符號用 $
import { Button, DatePicker, Input, NavBar, Toast } from 'antd-mobile';
import Icon from '@/components/Icon';
import './index.scss';
import classNames from 'classnames';
import { billListData } from '@/constants';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import { addBillList } from '@/store/module/billstore';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';

const New = () => {
  const navigate = useNavigate();
  // Hook 只能寫在元件裡面的最上層，不能放在元件外面
  const dispatch = useDispatch();
  // 控制帳單類型：pay 支出、income 收入（二選一，存「選了哪一個」，不用 true／false）
  const [billType, setBillType] = useState('pay');
  // 收集金額（受控元件）：antd-mobile 的 Input onChange 直接給字串，不是 event
  // 課程初始值是 0，輸入框會顯示「0」，打字變成「05」；改成空字串才會顯示 placeholder
  const [money, setMoney] = useState('');
  const moneyChange = (value) => {
    setMoney(value);
  };
  // 收集帳單分類（例如 food、salary）
  const [useFor, setUseFor] = useState('');
  // 保存帳單
  const saveBill = () => {
    const data = {
      type: billType,
      // 支出存負數、收入存正數；money 是字串，前面加 - 或 + 會轉成數字
      money: billType === 'pay' ? -money : +money,
      // 跟 data.json 現有資料同格式，例如 2026-10-24 10:36:42
      // date 是 Date 物件，直接送出會變成 ISO 格式（2026-12-13T16:00:00.000Z），要先用 dayjs 轉成文字
      date: dayjs(date).format('YYYY-MM-DD HH:mm:ss'),
      useFor: useFor,
    };
    console.log(data);
    if (money === '') {
      Toast.show({ content: '請輸入金額', icon: 'fail' });
      return;
    }
    if (useFor === '') {
      Toast.show({ content: '請選擇分類', icon: 'fail' });
      return;
    }
    dispatch(addBillList(data));
    navigate('/month');
  };
  const [dateVisible, setDateVisible] = useState(false);
  // 記帳日期：預設今天（初始值是空字串的話，沒選日期就存成空字串，dayjs('') 也會顯示 Invalid Date）
  const [date, setDate] = useState(new Date());

  const dateConfirm = (value) => {
    setDate(value);
    console.log(date);
  };
  return (
    <div className="keepAccounts">
      <NavBar className="nav" onBack={() => navigate(-1)}>
        記一筆
      </NavBar>

      <div className="header">
        <div className="kaType">
          <Button
            shape="rounded"
            className={classNames(billType === 'pay' && 'selected')}
            onClick={() => {
              setBillType('pay');
            }}
          >
            支出
          </Button>
          <Button
            className={classNames(billType === 'income' && 'selected')}
            onClick={() => {
              setBillType('income');
            }}
            shape="rounded"
          >
            收入
          </Button>
        </div>

        <div className="kaFormWrapper">
          <div className="kaForm">
            {/* onClick 綁在整個標籤上：點圖示、文字、留白都能打開（只綁在文字上，可以點的範圍太小） */}
            <div className="date" onClick={() => setDateVisible(true)}>
              <Icon type="calendar" className="icon" />
              {/* 先用 dayjs(date) 包起來才有 .format；date.format 會報錯，因為 Date 物件沒有 format */}
              <span className="text">{dayjs(date).format('YYYY-MM-DD')}</span>
            </div>
            {/*
              DatePicker 放在 .date 外面：它雖然用 portal 畫到 body，
              React 事件還是會沿著元件樹冒泡，放在裡面的話按「取消」會冒泡到上面的 onClick 又打開
            */}
            <DatePicker
              visible={dateVisible}
              // 受控的 DatePicker 不會自己關：取消、確定、點遮罩都會觸發 onClose，要自己改回 false
              onClose={() => setDateVisible(false)}
              className="kaDate"
              title="記帳日期"
              max={new Date()}
              onConfirm={dateConfirm}
            />
            <div className="kaInput">
              <Input
                className="input"
                placeholder="0.00"
                type="number"
                value={money}
                onChange={moneyChange}
              />
              <span className="iconYuan">$</span>
            </div>
          </div>
        </div>
      </div>

      <div className="kaTypeList">
        {/* 分類列表跟著帳單類型切換：billListData 的 key 剛好是 pay、income */}
        {billListData[billType].map((item) => {
          return (
            <div className="kaType" key={item.type}>
              <div className="title">{item.name}</div>
              <div className="list">
                {item.list.map((item) => {
                  return (
                    <div
                      onClick={() => {
                        setUseFor(item.type);
                      }}
                      className={classNames(
                        'item',
                        useFor === item.type ? 'selected' : '',
                      )}
                      key={item.type}
                    >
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
        <Button className="btn save" onClick={saveBill}>
          儲 存
        </Button>
      </div>
    </div>
  );
};

export default New;
