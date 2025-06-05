// Import http module
const http = require("http");

// Create http server
const myServer = http.createServer((req, res) => {
    console.log("New request received");

    // print request
    console.log(req);

    // end the server by sending response to client
    res.end("Hello from Server");
});

// Callback function inside createServer() handle all request coming to server by req variable
// req contains all information about request like IP adress, etc of user
// res contains user response



// code for listen
myServer.listen(8000, ()=>{
    console.log('Server started');
});

// If everything is ok, callback function will be executed


/*
    Port:
    -----
    O To run a server, we need a port. A port is like a door of a house.
    O A port in Node.js is a logical point where network connections start and end. Ports are software-based and managed by a computer's operating system. Each port is associated with a specific process or service.
    O In Node.js, ports are used to listen for incoming connections from clients. When a client connects to a port, the Node.js application can then send and receive data from the client.
    O The default port for Node.js applications is 3000. However, you can specify a different port when you start your application.

    O Each server has its own port i.e., multiple server cannot run on a single port.
    O To run server, we make the server listen on particular port for the incoming request.

*/