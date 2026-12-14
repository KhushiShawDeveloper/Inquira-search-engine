import Page from "../models/page.js";
import InvertedIndex from "../models/Invertedindex.js";


function tokenize(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 1);
}
async function rankPages(query) {

    const queryWords = [...new Set(tokenize(query))];

    if (queryWords.length === 0) {
        return [];
    }


    const totalPages = await Page.countDocuments();

    if (totalPages === 0) {
        return [];
    }


    const indexes = await InvertedIndex.find({
        word: { $in: queryWords }
    });

    const pageIds = new Set();

    for (const index of indexes) {
        for (const id of index.pages) {
            pageIds.add(id.toString());
        }
    }

    if (pageIds.size === 0) {
        return [];
    }

   
    const pages = await Page.find({
        _id: { $in: [...pageIds] }
    });


    const results = pages.map(page => {

        const text = [
            page.title,
            page.description,
            ...page.headings,
            page.content
        ].join(" ");

        const words = tokenize(text);
        const totalWords = words.length;

        const wordCount = {};

        for (const word of words) {
            wordCount[word] = (wordCount[word] || 0) + 1;
        }

        let score = 0;

        for (const index of indexes) {

            const word = index.word;

            const tf =
                (wordCount[word] || 0) / (totalWords || 1);

            const df = index.pages.length;

            // Smoothed IDF
            const idf =
                Math.log((totalPages + 1) / (df + 1)) + 1;

            score += tf * idf;
        }

        return {
            title: page.title,
            url: page.url,
            description: page.description,
            images: page.images || [],
            score: Number(score.toFixed(6))
        };
    });


    results.sort((a, b) => b.score - a.score);

    return results;
}
export default rankPages;