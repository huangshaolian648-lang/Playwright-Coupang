module.exports = {
  // 浏览器配置
  browser: {
    headless: false,
    slowMo: 100,
    channel: "chrome"
  },

  // 搜索关键词
  keyword: "자이로볼",

  // 采集数量（首页最多60）
  maxProducts: 60,

  // 每个商品采集评论数量
  maxReviews: 5,

  // 超时时间
  timeout: 60000,

  // 输出目录
  outputDir: "./output",

  // 是否下载图片（目前只保存图片URL）
  downloadImages: false,

  // 是否采集评论
  crawlReviews: true,

  // 评论排序方式
  reviewSort: "star",

  // Excel文件名
  excelName(keyword) {
    return `${keyword}采集表.xlsx`;
  },

  // 页面等待时间
  wait: {
    home: 3000,
    search: 5000,
    detail: 3000,
    review: 2000
  }
};