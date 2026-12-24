const restaurants = [
  {
    id: "lijiang",
    name: "麗江雲南米線（新北江店）",
    shortName: "麗江雲南米線",
    badge: "95 折街坊優惠",
    emoji: "🍜",
    cover: "cover-noodle",
    rating: "4.8",
    eta: "30–45 分鐘",
    delivery: "$2 外賣",
    tags: ["米線", "雲南菜", "可選辣度"],
    description: "天水圍新北江商場｜自選米線配料，一碗暖笠笠。",
    note: "每位最低消費 $50；辣度可選，餐牌上標示為圖片整理資料。",
    sections: [
      {
        title: "自選雲南米線",
        subtitle: "跟餐配料可自由選",
        category: "米線",
        items: [
          { id: "lijiang-pork", name: "雲南豬骨清湯米線", price: 31, desc: "清湯｜不辣｜配芽菜、腐竹、酸菜、韭菜、炸醬、茜蔥" },
          { id: "lijiang-sour", name: "雲南酸辣米線", price: 31, desc: "酸辣湯底｜辣度可選" },
          { id: "lijiang-pot", name: "雲南小鍋米線", price: 31, desc: "小鍋湯底｜辣度可選" },
          { id: "lijiang-spicy", name: "雲南麻辣米線", price: 31, desc: "麻辣湯底｜辣度可選" },
          { id: "lijiang-bridge", name: "雲南過橋米線", price: 62, desc: "火腿、腩肉、豬潤、雞丁、紅腸、鵪鶉蛋、韭菜、芽菜" }
        ]
      },
      {
        title: "招牌套餐",
        subtitle: "各味不可混合選配料",
        category: "米線",
        items: [
          { id: "lijiang-one", name: "招牌一味米線", price: 39, desc: "肥牛／腩肉／香辣中翼／紅燒肥腸，四選一" },
          { id: "lijiang-two", name: "二味套餐米線", price: 43, desc: "兩款配料組合，湯底可選" },
          { id: "lijiang-three", name: "三味套餐米線", price: 49, desc: "三款配料組合，湯底可選" },
          { id: "lijiang-four", name: "四味套餐米線", price: 53, desc: "四款配料組合，湯底可選" }
        ]
      },
      {
        title: "特色小食",
        subtitle: "配餐一流",
        category: "小食",
        items: [
          { id: "lijiang-pork-belly", name: "蒜泥白肉", price: 34, desc: "香辣蒜泥汁" },
          { id: "lijiang-intestine", name: "紅油肚絲", price: 34, desc: "紅油香辣" },
          { id: "lijiang-wing", name: "香辣中翼", price: 28, desc: "香脆惹味" },
          { id: "lijiang-tofu", name: "雲南臭豆腐", price: 28, desc: "香脆小食" },
           { id: "lijiang-chicken", name: "麻辣序佢", price: 38, desc: "鄔度餐" },
           { id: "lijiang-ear", name: "麻辣沽耘", price: 34, desc: "爽口惹味" },
          { id: "lijiang-crispy-pork", name: "臺拼焌份雞哉", price: 38, desc: "香脆攨脆" },
          { id: "lijiang-veg", name: "蠔油礟菜", price: 20, desc: "没大菜" }
        ]
      },
      {
        title: "鳳品",
        subtitle: "凍飲 +