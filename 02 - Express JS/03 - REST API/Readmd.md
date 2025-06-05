
Task:

O Here we are going to create REST API with exress with JSON data

O GET /users - list all users (this will return html page)

O GET /api/users - list all users (this will return JSON data)

// Dynamic path
O GET /api/user/1 - Get the user with ID 1
O GET /api/user/2 - Get the user with ID 2


GET /api/users/id
id -> not Variable | not Dynamic

Dynamic path parameters:
GET /api/users/:id
:id -> Variable | Dynamic


O POST/api/users - Create new user

O PATCH/api/users/1  - Edit the user with ID 1

O DELETE/api/users/1 - Delete the user with ID 1



Get raw data from a website:
----------------------------
mockaroo.com : it generates fake data



Steps:
-----
1. initialize package.json: npm init -y
2. install express: npm i express 