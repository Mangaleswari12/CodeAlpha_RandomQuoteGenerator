const quotes = [
{
    quote: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
},
{
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
},
{
    quote: "Dream big and dare to fail.",
    author: "Norman Vaughan"
},
{
    quote: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
}
];

function generateQuote() {
    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText =
        quotes[random].quote;

    document.getElementById("author").innerText =
        "- " + quotes[random].author;
}

generateQuote();