// Import module
const http = require("http");
const fs = require('fs');

// import url
const url = require("url");

// Create http server
const myServer = http.createServer((req, res) => {
    
    if(req.url ==='/favicon.ico') return res.end();

    // create logs
    const log = `${Date.now()} ${req.url}: New Req Received\n`;
    
    // url
    const myUrl = url.parse(req.url, true);   // true to take query parameters
    console.log(myUrl);

    // append logs
    fs.appendFile("log.txt", log, (err, data)=>{

        
        switch(myUrl.pathname){

            // for home page
            case '/':
                res.end("Home Page");
                break;
            
            // for about page
            case '/about':
                const userName = myUrl.query.myname; // for searching on browser "http://localhost:8000/about?myname=Amaresh"
                res.end(`Hi, ${userName}`);
                break;
            

            case "/search":
                const search = myUrl.query.search_query; // for searching on browser "http://localhost:8000/search?search_query=javascript+tic+toe"
                res.end("Here are your result for " + search);
                break;

            // default: if no page found
            default:
                res.end("404 page not found");
        }
    });

});




// code for listen
myServer.listen(8000, ()=>{
    console.log('Server started');
});
