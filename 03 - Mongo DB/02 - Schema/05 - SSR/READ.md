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
