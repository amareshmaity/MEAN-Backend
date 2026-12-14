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
