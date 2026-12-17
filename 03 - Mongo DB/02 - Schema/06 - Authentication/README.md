<<<<<<< HEAD


- **Authentication:** Who are you?
- **Authorization:** What are you allowed to do?

Let's understand them from the fundamentals and then connect them to stateful and stateless authentication in Express.js.

# **1. What is authentication?**

**Authentication is the process of verifying the identity of a user, client, or system.**

In a web application, authentication helps the backend determine whether someone accessing the application is actually the person they claim to be.

For example, suppose you have a blog application.

A user enters:

```
Email: user@gmail.com
Password: mypassword123
```

The frontend sends these credentials to the backend.

The backend checks whether:

1. The email exists in the database.
2. The submitted password matches the stored password hash.
3. The credentials are valid.

If everything is correct, the backend considers the user authenticated.

**Basic authentication flow**

**1. User**

Enters email and password

Login request

**2. Backend (Express.js)**

Receives and validates credentials

**3. MongoDB**

Retrieves the user's stored password hash

**Valid credentials**

User is authenticated

**Invalid credentials**

Login is rejected

### **How are passwords stored?**

A backend should never store users' plain-text passwords.

Instead, it stores a password hash using a suitable password-hashing algorithm, such as:

- bcrypt
- Argon2id

For example, MongoDB might store a user document like this:

```
{
    _id: ObjectId("..."),
    name: "John",
    email: "john@gmail.com",
    password: "$2b$12$hashedPassword..."
}
```

When the user logs in, the backend compares the submitted password against the stored hash using the password-hashing library.

```
const isPasswordValid = await bcrypt.compare(
    enteredPassword,
    user.password
);
```

If the result is `true`, the credentials are valid.

Notice that the backend does not decrypt the stored hash. Password hashing is designed to be one-way.

# **2. What is authorization?**

**Authorization is the process of determining what an authenticated user is permitted to access or perform.**

Authentication establishes identity. Authorization determines access rights.

Let's continue with the blog application.

Suppose there are three types of users:

| User  | Role        | Permissions                       |
| ----- | ----------- | --------------------------------- |
| John  | Admin       | Manage all users and posts        |
| Alice | Editor      | Create, edit and delete posts     |
| Bob   | Normal user | Read posts and manage own profile |

All three users can successfully log in.

Therefore, all three are authenticated.

However, they do not have the same permissions.

For example:

- John can delete any user's account.
- Alice can publish and manage blog posts.
- Bob can read published posts but cannot manage other users' posts.

This is authorization.

### **Authentication vs Authorization**

| Authentication                                            | Authorization                                   |
| --------------------------------------------------------- | ----------------------------------------------- |
| Verifies user identity                                    | Checks user permissions                         |
| Asks: Who are you?                                        | Asks: What can you do?                          |
| Happens before authorization                              | Normally follows authentication                 |
| Uses credentials, sessions, tokens, etc.                  | Uses roles, permissions, ownership and policies |
| Failure: 401 Unauthorized (HTTP meaning: unauthenticated) | Failure: 403 Forbidden                          |

**Important HTTP distinction:**

- `401 Unauthorized`: The request does not have valid authentication credentials.
- `403 Forbidden`: The server understands the request and the user's identity, but access is denied.

# **3. How authentication and authorization work together**

Let's consider this API endpoint:

```
DELETE /api/users/123
```

Suppose John wants to delete a user.

The backend performs two checks.

**Step 1: Authentication**

Is John logged in?

- Yes → Continue.
- No → Return `401 Unauthorized`.

**Step 2: Authorization**

Does John have permission to delete users?

- Yes → Delete the user.
- No → Return `403 Forbidden`.

**Complete request-validation flow**

**Incoming API request**

`DELETE /api/users/123`

**Authentication middleware**

Is the user logged in?

No

Return `401`

Yes

Continue

**Authorization middleware**

Does the user have permission?

No

Return `403`

Yes

Continue

**Execute controller**

Delete the requested user

This is why authentication and authorization should be implemented as separate responsibilities in a backend application.

# **4. What are stateful and stateless authentication?**

Now let's understand the two approaches you noticed during your MEAN backend revision.

After a successful login, the backend needs a way to recognize the user when they make subsequent requests.

There are two common approaches:

1. Stateful authentication (session-based authentication).
2. Stateless authentication (commonly token-based authentication).

The main difference is **where the server keeps the information needed to recognize an authenticated user.**

## **4.1 Stateful authentication**

In stateful authentication, the server maintains the user's authentication session.

This is commonly implemented using **sessions and cookies**.

Let's understand it step by step.

### **Step 1: User logs in**

The user submits login credentials.

```
POST /api/login
```

The backend verifies the credentials.

### **Step 2: Backend creates a session**

After successful authentication, the backend creates a session.

For example:

```
{
    sessionId: "abc123xyz",
    userId: "user101",
    role: "admin",
    expiresAt: "..."
}
```

The session information is stored on the server, often in Redis or a database.

### **Step 3: Backend sends a session cookie**

The server sends the session identifier to the browser using a cookie.

```
Set-Cookie: connect.sid=abc123xyz; HttpOnly; Secure
```

The browser stores that cookie.

### **Step 4: User makes another request**

Suppose the user wants to access their dashboard.

```
GET /api/dashboard
```

The browser automatically sends the applicable session cookie along with the request.

```
Cookie: connect.sid=abc123xyz
```

### **Step 5: Backend verifies the session**

The backend reads the session ID and looks up the corresponding session in its session store.

If a valid session exists, the backend identifies the user.

Otherwise, access is rejected.

**Stateful authentication architecture**

**Browser**

Stores session ID in cookie

HTTP requests and responses

**Express.js Server**

Reads session ID and validates it

**Session Store (Redis / Database)**

Stores session information


### **Advantages**

- The server has direct control over active sessions.
- Sessions can be invalidated immediately by deleting them.
- The browser only needs to store a session identifier, not the entire session.
- It is straightforward to manage logout and session expiration centrally.

### **Disadvantages**

- The server needs to maintain session state.
- Session storage needs to be managed.
- Multiple backend instances need access to a shared session store.
- Session-store availability and scalability need consideration.

## **4.2 Stateless authentication**

In stateless authentication, the backend does not maintain a server-side session for every authenticated user.

A commonly used implementation is **JWT (JSON Web Token) authentication**.

Instead of maintaining a session in a session store, the server issues a signed token to the user after successful authentication.

The client sends that token with subsequent requests.

### **Step 1: User logs in**

```
POST /api/login
```

The user submits their email and password.

The backend validates their credentials.

### **Step 2: Backend generates a JWT**

After successful authentication, the backend creates a signed token.

A JWT typically contains three parts:

```
HEADER.PAYLOAD.SIGNATURE
```

For example, the payload might contain:

```
{
    "userId": "user101",
    "role": "admin",
    "iat": 1797500000,
    "exp": 1797503600
}
```

Here:

- `userId`: Identifies the user.
- `role`: Represents the user's role.
- `iat`: Token issued-at time.
- `exp`: Token expiration time.

The backend signs the token using a secret key or private key.

**Important:** JWT payloads are encoded, not encrypted by default. Anyone possessing the token can generally decode and read its payload. Never put passwords, secrets, or sensitive personal information inside it.

### **Step 3: Backend sends the JWT**

The server returns the token to the client.

For example:

```
{
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

A more secure browser-based architecture commonly sends the token in an `HttpOnly`, `Secure` cookie rather than exposing it to JavaScript.

### **Step 4: Client sends JWT with subsequent requests**

The client includes the token when accessing protected routes.

For example:

```
GET /api/dashboard
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

### **Step 5: Backend verifies the JWT**

The backend verifies:

1. Whether the token's signature is valid.
2. Whether the token has expired.
3. Whether the token meets the expected issuer, audience and other relevant checks.

If valid, the backend can use the trusted claims to identify the user.

It does not need to retrieve a server-side session for that token.

**Stateless authentication architecture**

**Browser / Angular Client**

Stores and sends JWT

Requests with Authorization header or cookie

**Express.js Server**

Verifies JWT signature and claims

**Request Processing**

Uses the verified identity and permissions

No server-side session lookup is required for ordinary JWT verification.



# **5. Stateful vs stateless authentication: comparison**

| Feature               | Stateful (session)              | Stateless (JWT)                                                      |
| --------------------- | ------------------------------- | -------------------------------------------------------------------- |
| Server-side session   | Maintained                      | Not required for ordinary access-token verification                  |
| Client stores         | Session ID                      | Access token                                                         |
| Verification          | Session-store lookup            | Token signature and claims verification                              |
| Logout                | Invalidate/delete session       | Discard client token; access token may remain valid until expiry     |
| Immediate revocation  | Usually straightforward         | Requires extra mechanisms, such as a denylist or token-version check |
| Scaling               | Requires shared session storage | No shared session store required for basic JWT verification          |
| Common implementation | `express-session`               | `jsonwebtoken`                                                       |

One important thing: **stateless does not mean the server never accesses a database.**

For example, the backend may still retrieve user information from MongoDB, check account status, or verify current permissions. Stateless specifically means it does not need to maintain a session for each user to validate an ordinary request.

Also, JWT itself does not automatically make an application secure. Token storage, expiration, revocation, key management and transport security matter.

# **7. Important concepts to remember**

Here are several related terms you will encounter while developing MEAN backend applications:

| Term          | Meaning                                                                    |
| ------------- | -------------------------------------------------------------------------- |
| Credential    | Information used to prove identity, such as email and password             |
| Session       | Server-maintained authentication state                                     |
| Cookie        | Browser-managed data sent with matching HTTP requests                      |
| JWT           | Signed token containing claims                                             |
| Access token  | Short-lived token used to access protected resources                       |
| Refresh token | Credential used to obtain a new access token                               |
| Middleware    | Function that processes a request before it reaches the route handler      |
| RBAC          | Authorization based on user roles                                          |
| Permission    | A specific allowed action, such as `delete_post`                           |
| CSRF          | Attack that tricks a browser into making an unwanted authenticated request |
| XSS           | Attack that injects malicious scripts into a web page                      |

A few security principles are especially important:

- Always use HTTPS in production.
- Hash passwords with bcrypt or Argon2id.
- Never place sensitive information in a JWT payload.
- Set an appropriate token expiration time.
- Protect browser cookies with `HttpOnly`, `Secure` and suitable `SameSite` settings.
- Consider CSRF protection when using cookies for authentication.
- Do not rely on frontend route guards for authorization. Enforce access rules on the backend.
- Validate permissions using trusted server-side information, not user-submitted role values.
=======
# Authentication and Authorization

## Overview

Authentication and authorization are related security controls used to protect applications and their data.

- **Authentication (AuthN):** Verifies who a user or client is.
- **Authorization (AuthZ):** Determines what an authenticated identity is allowed to do.

For example, a user may authenticate successfully, but still be unauthorized to view another user's private record or access an administrator route.

<br/>

## Authentication

Authentication verifies a claimed identity using credentials or other proof. A typical login flow accepts a username or email and a password, looks up the account, and verifies the password against a secure password hash.

### Common Authentication Methods

- **Password-based:** The user proves identity with a password. This is common, but passwords must be protected against guessing, reuse, and database leaks.
- **Multi-factor authentication (MFA):** Requires proof from more than one category, such as something the user knows (password), has (security key), or is (biometric). A second factor can reduce risk if a password is stolen.
- **Session-based:** After successful login, the server creates a session and gives the browser a session identifier, usually in a cookie. The server stores session state and uses the identifier to look it up on later requests.
- **Token-based:** After login, a client presents a signed or opaque token with later requests. The server validates the token or looks up its state. JWT is one token format, not a complete authentication system.
- **Federated login:** An identity provider authenticates a user for an application. OpenID Connect (OIDC) adds an identity layer commonly used for sign-in on top of OAuth 2.0.

### Stateful and Stateless Approaches

These terms describe where authentication state is kept; they do not by themselves determine whether a system is secure.

| Approach | How it works | Trade-offs |
| --- | --- | --- |
| Stateful session | The server stores session data; the client holds a session ID. | Easy to revoke and update centrally; requires session storage and management across server instances. |
| Stateless token | The client presents a token containing or referencing identity and claims; a server can validate it without a per-request session lookup. | Can simplify distributed validation; revocation and permission changes are harder before token expiry unless additional state or short lifetimes are used. |

<br/>

## Authorization

Authorization checks whether an identity may perform a specific action on a specific resource. It should be enforced on every protected request, including API requests, rather than relying on hidden buttons or client-side checks.

### Common Access-Control Models

- **Role-based access control (RBAC):** Permissions are grouped into roles such as `user`, `editor`, or `admin`; users receive one or more roles.
- **Attribute-based access control (ABAC):** Decisions use attributes about the user, resource, action, and context. For example, a user can edit a document only when they own it and it is still a draft.
- **Access-control lists (ACLs):** A resource specifies which users or groups can perform particular actions on it.

Apply the **least-privilege principle**: grant only the access needed for the task, and deny access by default when a rule does not allow it.

### Authentication vs. Authorization

| Question | Control |
| --- | --- |
| “Who are you?” | Authentication |
| “May you do this?” | Authorization |

Authentication commonly happens before authorization, but each protected operation still needs its own permission check.

<br/>

## Typical Request Flow

1. A user submits credentials over HTTPS.
2. The server validates the input and finds the account.
3. The server verifies the credential, such as comparing a password with its stored hash.
4. If valid, the server creates a session or issues a token.
5. The client sends the session cookie or token on later requests.
6. Authentication middleware validates the credential and attaches the identity to the request context.
7. Authorization logic checks the requested action and resource.
8. The application performs the operation and returns an appropriate response.

<br/>

## Password and Credential Safety

- Never store passwords in plaintext or with reversible encryption. Store a password hash generated with a password-hashing algorithm designed for this purpose, such as Argon2id, bcrypt, or PBKDF2.
- Use a vetted library for password hashing and verification; do not invent a hashing scheme.
- Do not log passwords, session IDs, access tokens, or reset tokens.
- Use HTTPS for login and all authenticated traffic.
- Use generic login and recovery errors so responses do not reveal whether an account exists.
- Add rate limits and monitoring for repeated login and recovery attempts; avoid lockout behavior that lets attackers deny service to other users.
- Require re-authentication or other appropriate verification for sensitive account changes.
- Protect password-reset flows with random, single-use, expiring tokens and avoid exposing whether an email address is registered.

<br/>

## Session and Token Safety

### Cookie Sessions

- Use `Secure` cookies so browsers send them only over HTTPS.
- Use `HttpOnly` to prevent page scripts from reading the session cookie.
- Set an appropriate `SameSite` policy and add CSRF protection where needed.
- Rotate the session ID after login or privilege changes to reduce session-fixation risk.
- Set idle and absolute expiration, and invalidate server-side sessions on logout or when credentials or privileges change.

### Tokens and JWTs

- Use a well-maintained library to sign and validate tokens; verify the expected algorithm, issuer, audience, and expiration.
- Keep signing keys and secrets out of source control and rotate them according to a plan.
- Keep access-token lifetimes limited to the application's needs; design refresh and revocation behavior explicitly.
- Treat a bearer token like a password: anyone who obtains it may be able to use it until it expires or is revoked.
- Do not put secrets or sensitive personal data in a JWT payload. Signing protects integrity, but the payload is generally readable by its holder unless separately encrypted.
- Choose token storage carefully. Browser storage and cookies have different exposure and CSRF trade-offs; protect against XSS and CSRF based on the chosen design.

<br/>

## OAuth 2.0 and OpenID Connect

OAuth 2.0 is primarily a framework for delegated authorization: it lets a client obtain limited access to a resource on a user's behalf. It is not, on its own, a sign-in protocol. OpenID Connect (OIDC) builds an identity layer on OAuth 2.0 and is used when an application needs to authenticate a user through an identity provider.

Use a trusted identity provider and established libraries. Validate callback state and, for OIDC, validate the ID token and its issuer, audience, signature, and time claims. Do not treat an arbitrary access token as proof of a user's identity.

<br/>

## Node.js / Express Implementation Shape

Authentication and authorization are often implemented with middleware and route-level policies:

```js
app.get("/profile", requireAuthentication, getProfile);
app.delete("/users/:id", requireAuthentication, requireAdmin, deleteUser);
```

- `requireAuthentication` validates the session or token and sets the authenticated identity on the request.
- `requireAdmin` or a resource-specific policy checks permission before the controller performs the operation.
- Controllers should still verify resource ownership when access depends on a specific record. A valid login alone does not grant access to every record.

Return `401 Unauthorized` when valid authentication is missing or invalid, and `403 Forbidden` when the identity is known but lacks permission. Depending on the application, a `404 Not Found` may be used to avoid revealing whether a protected resource exists.

<br/>

## Common Security Mistakes

- Confusing authentication with authorization.
- Checking access only in the frontend or only on some routes.
- Trusting a user ID, role, or permission sent by the client without validating it.
- Storing plaintext passwords or weak, fast hashes.
- Accepting expired, incorrectly signed, or wrong-audience tokens.
- Putting sensitive data in readable token payloads.
- Failing to invalidate sessions after logout, password changes, or account compromise.
- Checking a role but forgetting object-level ownership and permissions.
- Revealing account existence through login or password-reset responses.

<br/>

## Related Project Notes

- `01 - Stateful` covers server-managed sessions.
- `02 - Stateless JWT` covers token-based authentication with JWT.

<br/>

## References

- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OpenID Connect: How it works](https://openid.net/developers/how-connect-works/)
>>>>>>> ff01b98503f47a8f173694f4896be80612045031
