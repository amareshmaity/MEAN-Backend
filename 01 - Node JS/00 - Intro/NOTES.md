# Node.js Intro — Structured Notes

## 1. A Quick Backdrop: JavaScript Before Node

For a long time, JavaScript could **only run inside a browser**. There was no way to run it on your machine directly.

How it worked in the browser:

- Every browser ships with its own **JavaScript engine** — that's the thing that actually executes JS code.
- Different browsers use different engines, which is one reason JS can behave slightly differently across them.

| Browser | JS Engine       |
| ------- | --------------- |
| Chrome  | V8              |
| Safari  | Apple JS engine |
| Firefox | SpiderMonkey    |

<br/>

## 2. Why Node.js Was Created

- Since JS was stuck in the browser, people needed an environment that could run it **outside** the browser.
- On **27 May 2009**, **Ryan Dahl** created Node.js.
- He built it with **C++**, wrapping around Chrome's **V8 engine**.
- Because of that C++ layer, JavaScript could finally talk to the native machine — things like:
  - File handling
  - Reading storage / doing whatever C++ can do
- It also made it possible to **build web servers using plain JavaScript**.

<br/>

## 3. What Exactly Is Node.js?

A few key points to keep straight:

- Node.js is an **open-source, cross-platform JavaScript runtime environment**.
- It is **not a language** and **not a framework** — it's a _runtime_ (a place where JS code can run).
- It runs the **V8 engine** (the same one from Google Chrome), but **outside the browser**. That's what makes it fast.

### Single-process, non-blocking model

- A Node.js app runs in a **single process** — it doesn't spawn a new thread for every request.
- Its standard library provides **asynchronous I/O** primitives, so JS code doesn't sit around blocking.
- When Node has to do I/O (read from network, query a database, touch the filesystem), it **doesn't block the thread and waste CPU** waiting. Instead, it resumes the work when the response comes back.

**Why this matters:** one server can handle **thousands of concurrent connections** without the headache (and bug potential) of managing thread concurrency.

### Other nice advantages

- **Same language on both sides:** millions of frontend devs who already know browser JS can write server-side code too — no need to learn a brand-new language.
- **You control the ECMAScript version:** instead of waiting for all users to update their browsers, you just pick the Node.js version (and can even enable experimental features with flags).

<br/>

## 4. Installing Node.js

Download from: <https://nodejs.org/en/learn/getting-started/how-to-install-nodejs>

Two download options:

| Version     | Meaning                     | Use it for                     |
| ----------- | --------------------------- | ------------------------------ |
| **LTS**     | Long Term Support — stable  | Production / everyday projects |
| **Current** | Unstable, experimental bits | Testing out new features only  |

> **Not recommended for production:** the _Current_ channel.

### The odd/even rule

Node.js follows an **odd/even release approach**:

- **Even versions** (18, 20, …) → **stable**
- **Odd versions** (19, 21, …) → **unstable**

<br/>

## 5. Node.js vs. the Browser

Useful official references:

- How much JS you need to know: <https://nodejs.org/en/learn/getting-started/how-much-javascript-do-you-need-to-know-to-use-nodejs>
- Node vs. browser differences: <https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser>
- The V8 engine: <https://nodejs.org/en/learn/getting-started/the-v8-javascript-engine>

**The practical takeaway:**

- Browser-only APIs like `window.alert('Hello')` **will not work** in Node — even though V8 is embedded in Node, **DOM-related features are stripped out**.
- In exchange, Node **adds** things browsers don't give you, like **hashing** and **cryptography**.
- So think of Node.js as an environment for **core JavaScript**, not for page/DOM work.

<br/>

## 6. First Steps in the Terminal

After installing, check your versions:

```bash
node -v    # Node.js version
npm -v     # npm version
```

### Running JS directly (Node REPL)

You can write JS in the browser console — here's the Node equivalent:

```bash
node                       # enter the Node environment
console.log("hello world"); # print a message
# press Enter to run
.exit                      # leave the Node environment
```

<br/>

## 7. NPM — Node Package Manager

### What it is

- **npm** is a free, open-source **package manager and registry** for Node.js projects.
- It's the **world's largest software registry** — **2.1 million+ packages** (frontend, robotics, mobile, and more).
- It started as a way to download/manage Node dependencies, but is now widely used for **frontend JavaScript** too.

### What a package manager does

- A collection of tools to **install, update, and manage dependencies**.
- **Dependencies** = external libraries/frameworks that give your app extra features.
- Package managers can also **configure, remove, and store** packages on disk.

> **Alternatives to npm:** Yarn and pnpm — worth checking out as well.

### Common npm commands

```bash
npm -v            # see npm version
npm init          # initialize a project — walks you through creating package.json step by step
npm init -y       # same, but answers "yes" to everything in one shot
```

More here: <https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager>

<br/>

## 8. The `package.json` File

A **JSON file at the root of your project** that describes the project. (See the sample `pckage.json` in this folder — note the filename typo.)

It typically holds:

- **Metadata:** name, version, description, author, license
- **Dependencies:** the other packages the project needs
- **Scripts:** commands you can run with `npm run`

How it's used:

- When you run `npm install`, npm reads `package.json` and installs everything listed under dependencies.
- Scripts let you shorthand common tasks — e.g. start the app, run tests.

In other words: it's how npm (and your teammates, and CI) know **what this project is and what it needs**.

### Sample (from `pckage.json`)

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "My Node.js project",
  "author": "John Doe",
  "license": "MIT",
  "dependencies": {
    "express": "^4.17.1",
    "body-parser": "^1.19.0"
  },
  "scripts": {
    "start": "node app.js",
    "test": "mocha"
  }
}
```

<br/>

## 9. Auto-Restart the Server with `nodemon`

Re-running the server manually after every code change gets old fast. **nodemon** watches your files and restarts the server for you.

```bash
npm install nodemon
```

Then in `package.json`, swap `node` for `nodemon` in the start script:

```json
"scripts": {
  "start": "nodemon app.js"
}
```

Now `npm start` keeps your server in sync with your changes.

<br/>

## Quick Reference — Commands at a Glance

| Command               | What it does                             |
| --------------------- | ---------------------------------------- |
| `node -v`             | Show Node.js version                     |
| `npm -v`              | Show npm version                         |
| `node`                | Start the Node REPL                      |
| `.exit`               | Leave the Node REPL                      |
| `npm init`            | Create `package.json` (interactive)      |
| `npm init -y`         | Create `package.json` (all defaults)     |
| `npm install`         | Install dependencies from `package.json` |
| `npm install nodemon` | Install nodemon (auto-restart helper)    |
| `npm start`           | Run the `start` script                   |

**Node:** use `node --watch index.js` to auto reload the application.

Inside package.json use "watch": "node --watch index.js" and then run the command `npm run watch`
