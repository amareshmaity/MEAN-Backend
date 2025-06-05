In section of REST API, we were not able to use post, patch and delete method.
In this section we use a new tool (POST MAN) to do above task.


POSTMAN Tool:
-------------
O Postman is a software application that helps developers build, test, document, and share APIs (Application Programming Interfaces). 
O It offers a variety of tools to help with the API lifecycle, including:
    > Design, Testing, Documentation, Mocking, Discovery, Workspaces, and Governance


What is its use?
----------------
o Postman allows users to send all HTTP verbs like GET, POST, PUT, DELETE, PATCH, etc. through a user-friendly interface. 
O It also provides automated testing, unit tests, integration tests, and load tests. 
O Postman's collaboration and documentation tools can help teams work together more efficiently and communicate API behavior effectively



Download:
---------
> Go to postman.com
> download for compitable version


> Install postman and open it
> You can send data to express app via body seciton of postman tool with post request
> All data that we have send via post request will be availabe in req.body(body seciton of incoming request in server)
> But express cannot receive data from req.body directly, that's why we need a middleware (middleware is like a plugin)

