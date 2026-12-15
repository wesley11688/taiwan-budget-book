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
// 編寫異步
const getBillList = () => {
  return async (dispatch) => {
    const res = await axios.get('http://localhost:8888/ka');
    dispatch(setBillList(res.data));
  };
};

// 新增帳單：POST 跟 GET 同一個網址，資料放第二個參數；
// json-server 會自動補上 id 並回傳完整那筆，所以存進 store 的是 res.data
const addBillList = (data) => {
  return async (dispatch) => {
    const res = await axios.post('http://localhost:8888/ka', data);
    dispatch(addBill(res.data));
  };
};

export { getBillList, addBillList };
const reducer = billStore.reducer;

export default reducer;
