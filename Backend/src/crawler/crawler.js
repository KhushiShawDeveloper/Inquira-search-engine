import axios from "axios";
import * as cheerio from "cheerio";
import robotsParser from "robots-parser";
import Page from "../models/page.js";

const USER_AGENT = "InquiraBot/1.0";

const delay =(ms)=> new Promise(resolve => setTimeout(resolve, ms));

function normalizeURL(url) {
    const normalizedUrl=new URL(url);
    normalizedUrl.hash="";
    return normalizedUrl.href;
}

async function getRobotsRules(startURL) {
    const origin=new URL(startURL).origin;
    const robotsUrl= `${origin}/robots.txt`;

    try {
        const response= await axios.get(robotsUrl,{
            timeout: 10000,
            headers: {
                "User-Agent": USER_AGENT
            },
            maxRedirects: 3
        });

        return robotsParser(robotsUrl, response.data);
    }catch (error) {

        if(error.response?.status === 404) {
            return robotsParser(robotsUrl, "");
        }

        throw new Error(`Failed to fetch robots.txt for ${startURL}: ${error.message}`);
    }
}

async function downloadPage(url,origin) {
      const response = await axios.get(url, {
        timeout: 10000,
        maxRedirects: 5,
        maxContentLength: 2 * 1024 * 1024,
        headers: {
            "User-Agent": USER_AGENT
        },
        validateStatus: status => status >= 200 && status < 300
    });

    const finalURL = response.request?.res?.responseUrl;

    if(finalURL && new URL(finalURL).origin !== origin) {
        throw new Error(`Redirected to a different origin: ${finalURL}`);
    }
    const contentType = response.headers["content-type"] || "";
    if(!contentType.includes("text/html")) {
        throw new Error(`Content type is not HTML: ${contentType}`);
    }
    return response.data;
}



function extractPageData(html, currentURL, origin) {
    const $=cheerio.load(html);

    $("script, style, noscript, svg, iframe").remove();

    const title=$("title").text().trim() || "";

    const description=$(`meta[name="description"]`).attr("content") || "";

    const headings=[];
    $("h1, h2, h3, h4, h5, h6").each((i, el) => {
        const heading=$(el).text().trim();
        if(heading) {
            headings.push(heading);
        }
    });

    const content = $("body").text()
        .replace(/\s+/g, " ")
        .trim();

    const links=new Set();
    $("a[href]").each((index, element) => {
        const href = $(element).attr("href");

        try {
            const absoluteURL = new URL(href, currentURL);

            if (
                ["http:", "https:"].includes(absoluteURL.protocol) &&
                absoluteURL.origin === origin
            ) {
                const normalized = normalizeURL(absoluteURL.href);
                links.add(normalized);
            }

        } catch {

        }
    });

    return { title, description, headings, content, links:[...links] };
}

async function crawler(startURL, maxPages=20)
{
    const normalizedStartURL=normalizeURL(startURL);
    const origin=new URL(normalizedStartURL).origin;

    const robots= await getRobotsRules(normalizedStartURL);
    const queue=[normalizedStartURL];
    const visited=new Set();

    let crawledCount=0;
    const crawlDelay = robots.getCrawlDelay(USER_AGENT);
    const delayMs = Math.max(
        2000,
        (Number(crawlDelay) || 2) * 1000
    );
    while(queue.length >0 && crawledCount < maxPages) {
        const currentURL=queue.shift();
        if(visited.has(currentURL)) {
            continue;
        }
        visited.add(currentURL);

        if(robots.isAllowed(currentURL, USER_AGENT)=== false) {
            console.log(`Crawling disallowed by robots.txt: ${currentURL}`);
            continue;
        }
        try {
            console.log(`Crawling: ${currentURL}`);
            const html= await downloadPage(currentURL, origin);
            const data= extractPageData(html, currentURL, origin);

            await Page.findOneAndUpdate(
                                { url: currentURL },
                {
                    url: currentURL,
                    title: data.title,
                    description: data.description,
                    headings: data.headings,
                    content: data.content,
                    links: data.links,
                    crawledAt: new Date()
                },
                { upsert: true, new: true }

            );
            crawledCount++;
            console.log("Saved:", data.title);

            for (const link of data.links) {
                if (!visited.has(link) && queue.length < maxPages * 10) {
                    queue.push(link);
                }
            }
        } catch (error) {
            console.error(
                "Failed:",
                currentURL,
                error.message
            );
        }

        await delay(delayMs);
        }
    console.log(`Crawling completed. Pages saved: ${crawledCount}`);
    return crawledCount;
}
export default crawler;
