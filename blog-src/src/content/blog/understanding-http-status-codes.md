---
title: "Understanding HTTP Status Codes: 2xx, 3xx, 4xx, and 5xx"
description: "Learn how HTTP status codes work, understand the differences between 2xx, 3xx, 4xx, and 5xx responses, and troubleshoot common API errors."
pubDate: 2026-12-11
category: "API Testing"
tags:
  - HTTP
  - API
  - Software Testing
  - QA Automation
  - Web Development
coverImage: "./images/understanding-http-status-codes.jpg"
---



## Introduction

When working with websites or APIs, you will often encounter HTTP status codes. These codes indicate whether an HTTP request was successful, redirected, rejected, or failed because of a server-side problem.

Understanding HTTP status codes is an essential skill for software developers, QA engineers, and anyone working with web applications.

For example, when you send an API request using Postman, you might receive responses such as:

- `200 OK`
- `201 Created`
- `400 Bad Request`
- `401 Unauthorized`
- `404 Not Found`
- `500 Internal Server Error`

But what do these codes actually mean?

In this article, we will explore the five main categories of HTTP status codes, common examples, and practical troubleshooting techniques.

## 1. What Are HTTP Status Codes?

HTTP status codes are three-digit numbers returned by a server in response to a client's HTTP request.

They help clients understand the result of a request without needing to inspect the entire response body.

HTTP status codes are divided into five categories:

| Category | Meaning | Description |
|---|---|---|
| 1xx | Informational | The request has been received and processing continues. |
| 2xx | Success | The request was successfully received and processed. |
| 3xx | Redirection | Further action is needed to complete the request. |
| 4xx | Client Error | The request contains an issue or cannot be fulfilled. |
| 5xx | Server Error | The server failed to process a valid request. |

Let's examine each category.

## 2. Understanding 2xx – Success

A 2xx status code indicates that the request was successfully received, understood, and accepted by the server.

Common examples:

| Status Code | Message | Explanation |
|---|---|---|
| 200 | OK | The request was successful. |
| 201 | Created | A new resource was successfully created. |
| 202 | Accepted | The request was accepted for processing, but processing may not be complete. |
| 204 | No Content | The request succeeded, but there is no response body. |

### Practical Example

Imagine you are building a user management API.

When you send a `GET` request to retrieve user information:

```http
GET /api/users/1
```

The server might return:

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

Response body:

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

This means the server successfully returned the requested user information.

**When to use it:**
- `200 OK`: Retrieving or updating a resource successfully.
- `201 Created`: Creating a new user or record.
- `204 No Content`: Successfully deleting a resource when no response body is needed.

## 3. Understanding 3xx – Redirection

A 3xx status code indicates that the client needs to take additional action, usually by accessing another URL.

Common examples:

| Status Code | Message | Explanation |
|---|---|---|
| 301 | Moved Permanently | The resource has permanently moved to another URL. |
| 302 | Found | The resource is temporarily available at another URL. |
| 304 | Not Modified | The resource has not changed since the last request. |
| 307 | Temporary Redirect | The request should be repeated at another URL using the same HTTP method. |
| 308 | Permanent Redirect | The resource has permanently moved, preserving the HTTP method. |

### Practical Example

Suppose a website changes its URL:

```text
https://example.com/old-page
```

to:

```text
https://example.com/new-page
```

The server may respond:

```http
HTTP/1.1 301 Moved Permanently
Location: https://example.com/new-page
```

The browser can then navigate to the new URL.

**When to use it:**
- Redirecting an old URL to a new URL.
- Enforcing HTTPS.
- Handling browser caching and conditional requests.

## 4. Understanding 4xx – Client Errors

A 4xx status code indicates that there is a problem with the request sent by the client.

This category is particularly important for developers and QA engineers because these errors frequently appear during API testing.

Common examples:

| Status Code | Message | Explanation |
|---|---|---|
| 400 | Bad Request | The request is invalid or malformed. |
| 401 | Unauthorized | Valid authentication credentials are missing or invalid. |
| 403 | Forbidden | The server understood the request but refuses to authorize it. |
| 404 | Not Found | The requested resource does not exist or cannot be found. |
| 405 | Method Not Allowed | The HTTP method is not supported for the requested resource. |
| 409 | Conflict | The request conflicts with the current state of the resource. |
| 415 | Unsupported Media Type | The request uses an unsupported media type. |
| 422 | Unprocessable Content | The request is syntactically valid but contains instructions or data that cannot be processed. |
| 429 | Too Many Requests | The client has sent too many requests within a given period. |

### Practical Examples

**Example 1: 400 Bad Request**

You send an invalid JSON payload:

```json
{
  "name": "John Doe",
  "email":
}
```

The server may reject the request because the JSON is malformed.

**Example 2: 401 Unauthorized**

You access a protected API without a valid authentication token:

```http
GET /api/profile
Authorization: Bearer invalid_token
```

The server may respond:

```http
HTTP/1.1 401 Unauthorized
```

**Example 3: 403 Forbidden**

You are authenticated, but your account does not have permission to access an administrator-only resource.

**Example 4: 404 Not Found**

You request a user that does not exist:

```http
GET /api/users/99999
```

The server responds with `404 Not Found` if that resource cannot be found.

**Example 5: 422 Unprocessable Content**

You submit a registration request with an invalid email format:

```json
{
  "name": "John Doe",
  "email": "invalid-email"
}
```

The API may return `422` with validation details.

### How to Troubleshoot 4xx Errors

1. Check the request URL and HTTP method.
2. Validate the request body and JSON format.
3. Verify authentication tokens and authorization permissions.
4. Check required headers, such as `Content-Type`.
5. Review API validation messages.
6. Confirm that the requested resource exists.

## 5. Understanding 5xx – Server Errors

A 5xx status code indicates that the server encountered a problem while processing a request.

Unlike 4xx errors, which generally relate to client requests, 5xx errors usually indicate a server-side issue.

Common examples:

| Status Code | Message | Explanation |
|---|---|---|
| 500 | Internal Server Error | An unexpected condition occurred on the server. |
| 501 | Not Implemented | The server does not support the functionality required to fulfill the request. |
| 502 | Bad Gateway | A gateway or proxy received an invalid response from an upstream server. |
| 503 | Service Unavailable | The server is temporarily unable to handle the request. |
| 504 | Gateway Timeout | A gateway or proxy did not receive a timely response from an upstream server. |

### Practical Examples

**Example 1: 500 Internal Server Error**

An application attempts to execute a database query, but an unexpected exception occurs.

The server returns:

```http
HTTP/1.1 500 Internal Server Error
```

**Example 2: 502 Bad Gateway**

An API gateway forwards a request to another service but receives an invalid response.

**Example 3: 503 Service Unavailable**

A service is temporarily unavailable because of maintenance or excessive traffic.

**Example 4: 504 Gateway Timeout**

An upstream service takes too long to respond, causing the gateway to time out.

### How to Troubleshoot 5xx Errors

1. Check application logs.
2. Review server and database connectivity.
3. Check whether dependent services are available.
4. Investigate server resource usage.
5. Review API gateway and reverse proxy configurations.
6. Check request timeout settings.

For QA engineers, it is important to capture the request details, response body, timestamp, and environment when reporting server errors.

## 6. How to Test HTTP Status Codes Using Postman

Postman is a useful tool for testing APIs and verifying HTTP responses.

Here is a simple workflow:

1. Open Postman.
2. Create a new HTTP request.
3. Enter an API endpoint.
4. Select the appropriate HTTP method.
5. Add authentication or request headers if required.
6. Send the request.
7. Check the HTTP status code and response body.

For example, send a request to a test API:

```http
GET https://jsonplaceholder.typicode.com/posts/1
```

A successful response should return:

```http
200 OK
```

You can also add a Postman test:

```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
```

This automatically verifies that the API returns the expected status code.

## 7. Why HTTP Status Codes Matter for QA Engineers

For QA engineers, HTTP status codes are more than just numbers. They are important indicators for validating application behavior.

When testing an API, QA engineers should verify:

- Whether successful requests return the expected 2xx status.
- Whether invalid requests return the appropriate 4xx status.
- Whether server failures are handled correctly.
- Whether error messages provide useful information.
- Whether sensitive information is excluded from error responses.

For example, an API that receives invalid authentication credentials should not return `200 OK` while silently failing the operation.

The expected response should match the API's documented behavior.

## 8. Conclusion

HTTP status codes help developers and QA engineers understand how web applications and APIs respond to client requests.

The five main categories are:

- **1xx:** Informational responses.
- **2xx:** Successful responses.
- **3xx:** Redirection responses.
- **4xx:** Client error responses.
- **5xx:** Server error responses.

By understanding these categories and their common status codes, you can troubleshoot API problems more effectively, write better test cases, and improve application reliability.

Whether you are a backend developer, frontend developer, or QA engineer, understanding HTTP status codes is a fundamental skill in modern software development.

**Keep learning, keep testing, and keep improving!**