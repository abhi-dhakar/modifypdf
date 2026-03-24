fetch("https://modifypdf.in").then(r => console.log('non-www:', r.url));
fetch("https://www.modifypdf.in").then(r => console.log('www:', r.url));
