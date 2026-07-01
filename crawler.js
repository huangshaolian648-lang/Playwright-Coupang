const fs = require("fs");

async function crawlHome(page) {

    const products = await page.$$eval(
        "li[data-id]",
        items => {

            return items.map((item, index) => {

                const getText = (selector) => {
                    const el = item.querySelector(selector);
                    return el ? el.innerText.trim() : "";
                };

                const img = item.querySelector("img");

                const a = item.querySelector("a");

                let id = "";

                if (item.dataset.id)
                    id = item.dataset.id;

                else if (a) {

                    const href = a.href || "";

                    const m = href.match(/products\/(\d+)/);

                    if (m) id = m[1];
                }

                let shipping = "";

                const html = item.innerHTML;

                if (html.includes("로켓배송"))
                    shipping = "蓝火";

                else if (html.includes("로켓직구"))
                    shipping = "橙火";

                else
                    shipping = "自发货";

                let brand = "";

                const brandNode = item.querySelector(".text-xs");

                if (brandNode)
                    brand = brandNode.innerText.trim();

                return {

                    排名: index + 1,

                    产品ID: id,

                    品牌: brand,

                    标题: getText(".ProductUnit_productName__v9wSh"),

                    价格: getText(".Price_price__zQ0Yg"),

                    评分: getText(".Rating_rating__score"),

                    评论数: getText(".Rating_ratingCount__pSS3j"),

                    物流: shipping,

                    最新评论时间: "",

                    图片: img ? img.src : ""
                };

            });

        });

    return products;

}

module.exports = {
    crawlHome
};