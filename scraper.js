const axios = require("axios");
const cheerio = require("cheerio");
const iconv = require("iconv-lite");

const scraperData = { latestData: [] };

async function scrapeWebsite() {
  try {
    const url = "https://www.elmundo.es/ultimas-noticias.html";
    const response = await axios.get(url, {
      responseType: 'arraybuffer' 
    });
  
    const decodedBody = iconv.decode(response.data, 'latin1');

    const $ = cheerio.load(decodedBody);

    scraperData.latestData = [];

    $("article.ue-c-cover-content").each((i, elem) => {
      const title = $(elem).find("h2.ue-c-cover-content__headline").text().trim();
      const description = $(elem).find("p.ue-c-cover-content__standfirst").text().trim();
      const link = $(elem).find("a.ue-c-cover-content__link").attr("href");

      if (title) {
        scraperData.latestData.push({
          title,
          description,
          link: link ? (link.startsWith("http") ? link : `https://www.elmundo.es${link}`) : ""
        });
      }
    });

    console.log("Scraped", scraperData.latestData.length, "El Mundo articles");
  } catch (err) {
    console.error("Error fetching the page:", err.message);
  }
}

scrapeWebsite();

setInterval(scrapeWebsite, 10 * 60 * 1000);
module.exports = { scraperData, scrapeWebsite };
