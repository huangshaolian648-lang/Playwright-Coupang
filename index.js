const fs = require("fs");
const path = require("path");

const config = require("./config");
const { crawlProducts } = require("./crawler");
const { exportExcel } = require("./excel");

(async () => {
    try {

        console.clear();

        console.log("========================================");
        console.log("      Coupang 智能采集助手");
        console.log("========================================");
        console.log("");

        // 创建输出目录
        if (!fs.existsSync(config.outputDir)) {
            fs.mkdirSync(config.outputDir, {
                recursive: true
            });
        }

        console.log("关键词：", config.keyword);
        console.log("开始采集...");
        console.log("");

        // 开始采集
        const products = await crawlProducts(config);

        console.log("");
        console.log("----------------------------------------");
        console.log("采集完成");
        console.log("商品数量：", products.length);
        console.log("----------------------------------------");
        console.log("");

        // 导出Excel
        const excelPath = path.join(
            config.outputDir,
            config.excelName(config.keyword)
        );

        await exportExcel(products, excelPath);

        console.log("");
        console.log("Excel 导出成功");
        console.log(excelPath);
        console.log("");

    } catch (err) {

        console.log("");
        console.log("程序运行失败");
        console.log(err);

    }
})();