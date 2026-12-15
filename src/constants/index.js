// 帳單分類常數（課程提供的資料，資料夾課程拼成 contants，這裡用正確的 constants）
// 1. billListData：記帳分類，分成支出（pay）、收入（income），每一大類底下有 list 小類
// 2. 帳單資料裡的 useFor 存的是小類的 type（例如 food、taxi），畫面要顯示中文就查 billTypeToName
// 3. 名稱改成台灣用語（課程是簡體）；課程收入第一類 name 誤寫成「其他支出」，這裡改成「職業收入」

export const billListData = {
  pay: [
    {
      type: 'foods',
      name: '餐飲',
      list: [
        { type: 'food', name: '餐費' },
        { type: 'drinks', name: '酒水飲料' },
        { type: 'dessert', name: '甜點零食' },
      ],
    },
    {
      type: 'taxi',
      name: '交通',
      list: [
        { type: 'taxi', name: '計程車、租車' },
        { type: 'longdistance', name: '車票機票' },
      ],
    },
    {
      type: 'recreation',
      name: '休閒娛樂',
      list: [
        { type: 'bodybuilding', name: '運動健身' },
        { type: 'game', name: '休閒玩樂' },
        { type: 'audio', name: '影音娛樂' },
        { type: 'travel', name: '旅遊度假' },
      ],
    },
    {
      type: 'daily',
      name: '日常支出',
      list: [
        { type: 'clothes', name: '服飾' },
        { type: 'bag', name: '鞋帽包包' },
        { type: 'book', name: '書籍學習' },
        { type: 'promote', name: '進修課程' },
        { type: 'home', name: '居家佈置' },
      ],
    },
    {
      type: 'other',
      name: '其他支出',
      list: [{ type: 'community', name: '社區管理費' }],
    },
  ],
  income: [
    {
      type: 'professional',
      name: '職業收入',
      list: [
        { type: 'salary', name: '薪水' },
        { type: 'overtimepay', name: '加班費' },
        { type: 'bonus', name: '獎金' },
      ],
    },
    {
      type: 'other',
      name: '其他收入',
      list: [
        { type: 'financial', name: '投資理財' },
        { type: 'cashgift', name: '禮金紅包' },
      ],
    },
  ],
};

// 把所有小類攤平成「type → 中文名稱」的對照表，例如 { food: '餐費', taxi: '計程車、租車', ... }
export const billTypeToName = Object.keys(billListData).reduce((prev, key) => {
  billListData[key].forEach((bill) => {
    bill.list.forEach((item) => {
      prev[item.type] = item.name;
    });
  });
  return prev;
}, {});
