function getLinks() {
    const links = document.querySelectorAll("div.a3s a[href]");

    /* for (const link of links) {
        console.log(link.innerText, link.href);
    }*/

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
        if (looksLikeUrl(link.innerText) && getDomain(link.innerText)!==getDomain(link.href)&& !getDomain(link.href).endsWith("." + getDomain(link.innerText))){
            mismatches.push(link);
        }
    }
    return mismatches;
}

function getSender(){
    const email = document.querySelector("span.gD")?.getAttribute("email");
    const name = document.querySelector("span.gD")?.getAttribute("name");
    return { email:email, name:name };
}