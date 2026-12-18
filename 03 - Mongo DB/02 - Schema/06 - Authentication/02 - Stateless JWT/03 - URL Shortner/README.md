Problems with stateful(session id based) authentication:
--------------------------------------------------------
>>> There is a big fault with this authentication. If for some reason server is restart or session id(state) within server will lost, all users will be logged out. To access features they must be log in again.

>>> This authentication is memory intensive i.e., it uses the server memory but our server has limited memory. We should use minimum server memory.

>>> To solve this problem we have stateless authetication.




What is stateless authentication:
---------------------------------
O Stateless authentication in Node.js is a way of verifying user identity without the server storing any session information about the user. 
O This means that each request from the client to the server must contain all the information needed for authentication, typically in the form of a token.




Here's how it works:
--------------------
1. User Authentication: The user provides their credentials (e.g., username and password) to the server.

2. Token Generation: If the credentials are valid, the server generates a unique token, usually a JSON Web Token (JWT), containing information about the user's identity and permissions.

3. Token Sent to Client: The server sends the token back to the client, typically in the response header or body.

4. Client Sends Token: The client includes the token in the header of each subsequent request to the server.

5. Server Verifies Token: The server extracts the token from the request, verifies its authenticity and integrity, and extracts the user information contained within it.

6. Access Granted or Denied: Based on the verified user information, the server grants or denies access to the requested resource.





Advantages of Stateless Authentication:
---------------------------------------

O Scalability:

    Since the server doesn't store session data, it can handle a large number of requests without worrying about session management overhead.

O Improved Performance:
    
    Stateless authentication can lead to better performance as there's no need to look up session data in a database or cache for every request.

O Easier Deployment:
    Stateless applications are easier to scale horizontally and deploy across multiple servers.







JWT:
---
JSON Web Token is an open standard for securely transferring data within parties using a JSON object. JWT is used for stateless authentication mechanisms for users and providers, this means maintaining sessions on the client side instead of storing sessions on the server. 

Reference: https://www.geeksforgeeks.org/jwt-authentication-with-node-js/


Installation: npm i jsonwebtoken