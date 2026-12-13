import Page from "../models/page.js";
import InvertedIndex from "../models/Invertedindex.js";

// convert text into searchable word
function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 2);;
}

async function buildIndex() {


    const pages = await Page.find();

    for (const page of pages) {

        // Combine all searchable text
        const text = [
            page.title,
            page.description,
            ...page.headings,
            page.content
        ].join(" ");

        // Extract words
        const words = new Set(tokenize(text));

        // Connect each word with the page ID
        for (const word of words) {

            await InvertedIndex.updateOne(
                { word: word },
                {
                    $addToSet: {
                        pages: page._id
                    }
                },
                { upsert: true }
            );
        }
    }

    console.log("Inverted index built successfully!");
}

export default buildIndex;