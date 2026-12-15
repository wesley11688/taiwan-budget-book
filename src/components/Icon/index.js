// 帳單分類圖示（目前是靜態模板，圖示先寫死 food）
// 圖示來自課程的阿里雲 OSS：https://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/reactbase/ka/<type>.svg（2026-12-16 確認還能用）
const Icon = ({ type }) => {
  return (
    <img
      src={`https://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/reactbase/ka/${type}.svg`}
      alt="icon"
      style={{
        width: 20,
        height: 20,
      }}
    />
  );
};

export default Icon;
