
Topic: Authentication
------

Learning Objective: 
-------------------
Learn how to use authentication in node js. In our case we add the authentication to URL shortner project.





New files add to previous project(URL shortner):
------------------------------------------------

For creating and handling signup form

1. user.js to models (User schema and model)
2. user.js to routes (User login and sign in related job)
3. user.js to controller (function to control the router)
4. signup.ejs to views (for sign up form)
5. Add get request for signup page in static router



------------------
Now add features to set some rules: We want users who have already signup are able to use URL shortner


For creating and handling signin form

1. Add login router to user.js in router
2. Make the function in controller
3. make login.js inside views
4. Add login get request inside staticRouter.js




------------------
Create session id for login:

> Session id is a unique id for loggin in an account
> To generate session id, you can use uuid package from npmjs.com

    > install and use
    > npm i uuid

> Add some code inside user.js in controller
> Make auth.js in service folder
> add cookie to user.js in controller 

    cookie is used to store uuid created for a session for log in. You can use this cookie in middleware. If particular cookie is matched with user uuid for a particular session, user is able to log in.

    To see cookie: inspect > application > cookie

> Create middleware auth.js inside middleware folder
> install cookie-parser : npm i cookie-parser
> use cookie-parser in index.js






