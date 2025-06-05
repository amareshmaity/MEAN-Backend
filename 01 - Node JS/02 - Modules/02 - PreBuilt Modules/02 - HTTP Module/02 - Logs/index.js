// Import module
const http = require("http");
const fs = require('fs');

// Create http server
const myServer = http.createServer((req, res) => {
    console.log("New request received");

    // create logs
    const log = `${Date.now()} ${req.url}: New Req Received\n`;
    
    // append the log
    // Always use aynchronous function (Non blocking task), otherwise if there are multiple requests in server, all threads become busy in work and later requests remains in waiting list for a long time.
    fs.appendFile("log.txt", log, (err, data)=>{

        // all req and res are handled inside this arrow function
        // end the server by sending response to client (response for different pages)
        switch(req.url){

            // for home page
            case '/':
                res.end("Home Page");
                break;
            
            // for about page
            case '/about':
                res.end("about page: I am Amaresh Maity");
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
