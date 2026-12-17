
## Topic: SSR (Server Side Rendering)

Server Side Rendering (SSR) is used to render web pages on the server before sending them to the client. This allows for faster page loads, improved performance, and an SEO-friendly rendering solution for web applications.

In addition, SSR can provide a better experience for users with slower internet connections or devices with limited memory and processing power by performing the initial rendering of components on the server.



Advantage: 
------------
* SSR provides faster initial page loads because all the necessary data is already rendered on the server before being sent to the client’s browser.

* When using traditional SPAs for web applications, there can often be issues related to SEO due to Google being unable to crawl through all your dynamic content during indexing. This is caused by only serving up JavaScript files that cannot easily be indexed by bots such as those used by Google or Bing etc.

* By having most parts of your application already rendered ahead of time you effectively eliminate any potential lag times while waiting for components or sections within an app/site.




Node.js Server Side Rendering (SSR) using EJS:
----------------------------------------------
 * https://www.geeksforgeeks.org/node-js-server-side-rendering-ssr-using-ejs/
 * https://www.geeksforgeeks.org/server-side-rendering-using-express-js-and-ejs-template-engine/?ref=ml_lbp
 

EJS:
----
The EJS (Embedded JavaScript) module is a popular **templating engine for Node.js** that lets you generate **dynamic HTML markup using plain JavaScript**.

Instead of serving static HTML pages, EJS allows you to inject variables, loops, and conditional logic directly into your HTML files. It is most commonly used as a view engine in Express.js applications to render data from a server or database (like MongoDB) before sending the finished HTML page to the browser.

> npm install ejs





Notes:
------
* Bitly is a website for URL shortner: https://bitly.com/

* To make url shortner, you should use npm shortid service: npmjs.com > search for nanoid : https://github.com/ai/nanoid/blob/main/README.id-ID.md

* install nano id => npm i shortid (here nano id is not working, that's why i use shortid)

* Install VS Code extension (EJS Language support), for using EJS in VS Code




Show the output:
----------------
Use below url for individual requests

* post request: http://localhost:8001/url
* get request : http://localhost:8001/shortid