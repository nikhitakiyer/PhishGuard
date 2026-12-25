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

function getDomain(address) {
    if (!address.startsWith("http")){
        address = "https://" + address;
    }
    return new URL(address).hostname.replace("www.", "");
}

function findMismatches(){
    const mismatches = [];
    for (const link of getLinks()){
        if (looksLikeUrl(link.innerText) && getDomain(link.innerText)!==getDomain(link.href)){
            mismatches.push(link);
        }
    }
    return mismatches;
}