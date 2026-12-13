import Page from "../models/page.js";
import InvertedIndex from "../models/Invertedindex.js";
import rankPages from "../ranking/tfidf.js";

async function searchPages(query) {
    // Normalize the query
    // const words = query.toLowerCase()
    //     .replace(/[^\w\s]/g, "")
    //     .trim()
    //     .split(/\s+/);

     // Find matching words in the inverted index
    // const matchingIndexes = await InvertedIndex.find({
    //     word: { $in: words }
    // });
    // // Get the page IDs from the matching indexes
    // const pageIds = matchingIndexes.flatMap(
    //     index => index.pages
    // );
    // Remove duplicate page IDs
    //  const uniquePageIds = [...new Set(
    //     pageIds.map(id => id.toString())
    // )];
    // Retrieve matching pages
    // const results = await Page.find({
    //     _id: { $in: uniquePageIds }
    // }).select("title url description");

    // return results;
    return await rankPages(query);
}

export default searchPages;