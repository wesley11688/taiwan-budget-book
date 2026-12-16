// 帳單列表
import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const billStore = createSlice({
  name: 'billstore',
  initialState: {
    billList: [],
  },
  reducers: {
    // 同步修改方法
    setBillList(state, action) {
      state.billList = action.payload;
    },
    addBill(state, action) {
      state.billList.push(action.payload);
    },
  },
});
const { setBillList, addBill } = billStore.actions;
// 線上示範版（GitHub Pages）沒有 json-server，資料改成：
// 1. 第一次打開讀打包進去的 data.json（build 時從 server/data.json 複製過去）
// 2. 之後記的帳存在瀏覽器的 localStorage，重新整理也還在（只存在使用者自己的瀏覽器）
// 本機 npm start 是開發模式（NODE_ENV 是 development），照課程用 json-server
const IS_DEMO = process.env.NODE_ENV === 'production';
const STORAGE_KEY = 'taiwan-budget-book:billList';

// 編寫異步
const getBillList = () => {
  return async (dispatch) => {
    if (IS_DEMO) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        dispatch(setBillList(JSON.parse(saved)));
        return;
      }
      // PUBLIC_URL 是 package.json 的 homepage 路徑（/taiwan-budget-book），不加會去網域根目錄找而 404
      const res = await axios.get(`${process.env.PUBLIC_URL}/data.json`);
      dispatch(setBillList(res.data.ka));
      return;
    }
    const res = await axios.get('http://localhost:8888/ka');
    dispatch(setBillList(res.data));
  };
};

// 新增帳單：POST 跟 GET 同一個網址，資料放第二個參數；
// json-server 會自動補上 id 並回傳完整那筆，所以存進 store 的是 res.data
const addBillList = (data) => {
  return async (dispatch, getState) => {
    if (IS_DEMO) {
      // 照 json-server 的做法自己補 id：目前最大的 id + 1
      const { billList } = getState().billstore;
      const id = Math.max(0, ...billList.map((item) => item.id)) + 1;
      dispatch(addBill({ ...data, id }));
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(getState().billstore.billList),
      );
      return;
    }
    const res = await axios.post('http://localhost:8888/ka', data);
    dispatch(addBill(res.data));
  };
};

export { getBillList, addBillList };
const reducer = billStore.reducer;

export default reducer;
