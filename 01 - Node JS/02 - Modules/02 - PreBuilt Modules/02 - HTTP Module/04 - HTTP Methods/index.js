// Import module
const http = require("http");
const fs = require('fs');

// import url
const url = require("url");

// Create http server
const myServer = http.createServer((req, res) => {
    
    if(req.url ==='/favicon.ico') return res.end();

    // create logs
    const log = `${Date.now()} ${req.method} ${req.url}: New Req Received\n`; // req.method
    
    // url
    const myUrl = url.parse(req.url, true);
    console.log(myUrl);

    // append logs
    fs.appendFile("log.txt", log, (err, data)=>{

        
        switch(myUrl.pathname){

            // for home page (search for http://localhost:8000/ in browser)
            case '/':
                if(req.method === "GET")
                    res.end("Home Page");
                break;
            
            // for about page
            case '/about':
                res.end("Home Page");
                break;


            // for sign up (for url http://localhost:8000/signup)
            case '/signup':
                if(req.method === 'GET'){res.end("This is a sign up form")}
                else if(req.method === "POST"){
                    //Data Base Query
                    res.end("Success");
                }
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
