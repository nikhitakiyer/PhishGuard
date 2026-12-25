function getLinks() {
    const links = document.querySelectorAll("div.a3s a[href]");

    for (const link of links) {
        console.log(link.innerText, link.href);
    }

    return links;
}

function looksLikeUrl(text) {
    return text.includes(".") && !text.includes(" ");
}