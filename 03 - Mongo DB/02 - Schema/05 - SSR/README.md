<<<<<<< HEAD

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
=======
# Server-Side Rendering (SSR) with EJS

## What Is SSR?

Server-side rendering generates HTML on the server and sends the rendered page to the browser. The server can include data in the initial HTML response, so the browser can display content without first building the entire page from client-side JavaScript.

## Benefits

- **Faster initial content:** The browser receives rendered HTML with the response. Actual speed depends on the server, network, and page.
- **Search visibility:** Search crawlers receive page content in HTML, which can make it easier to index than content that appears only after client-side JavaScript runs.
- **Less client-side rendering work:** The server handles the initial template rendering, which can help on devices with limited processing power.

## EJS Templates in Express

EJS is a template engine that lets Express render HTML using data supplied by the server.

Install EJS if setting up a new project:

```bash
npm install ejs
```

Configure Express to use EJS and point it to the views directory:

```js
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
```

Render a template and pass it data:

```js
res.render("home", { urls: allUrls });
```

Inside an EJS template, `<%= value %>` outputs an escaped value, while `<% ... %>` runs JavaScript such as a loop or condition.

## Example App: URL Shortener

This project uses Express, EJS, Mongoose, and `shortid` to create short links and display URL analytics.

### Request Flow

1. `GET /` loads URL records and renders `views/home.ejs` with the URL list.
2. The form submits the original URL to `POST /url`.
3. The controller creates a short ID, stores the URL in MongoDB, and renders `home.ejs` with the new ID.
4. `GET /:shortId` finds the stored URL, records a visit timestamp, and redirects to the original URL.

### Routes

| Method | Path | Result |
| --- | --- | --- |
| `GET` | `/` | Render the home page and URL analytics |
| `POST` | `/url` | Create a short URL and render its ID |
| `GET` | `/:shortId` | Record a visit and redirect to the original URL |

The app listens on port `8001` and connects to `mongodb://127.0.0.1:27017/short-url`.

## Project Structure

```text
05 - SSR/
├── controlers/url.js   # Short URL creation logic (folder spelling as in project)
├── models/url.js       # URL data model
├── routes/             # URL and home page routes
├── views/home.ejs      # HTML template rendered by Express
├── connect.js          # MongoDB connection
└── index.js            # Express setup and route mounting
```

## Run the App

From this directory:

```bash
npm install
npm start
```

Open `http://localhost:8001/` to use the URL shortener.

## References

- [Node.js server-side rendering with EJS](https://www.geeksforgeeks.org/node-js-server-side-rendering-ssr-using-ejs/)
- [Server-side rendering with Express and EJS](https://www.geeksforgeeks.org/server-side-rendering-using-express-js-and-ejs-template-engine/)

## Related Note

`shortid` generates the short IDs used by this project. Short URLs are served by this app; Bitly is a separate URL-shortening service.
>>>>>>> ff01b98503f47a8f173694f4896be80612045031
