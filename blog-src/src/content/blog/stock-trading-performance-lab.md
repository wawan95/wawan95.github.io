
---
title: "Building a Stock Trading API Performance Testing Lab with FastAPI, PostgreSQL, and Apache JMeter"
description: "A practical engineering case study exploring how to build a stock trading API using FastAPI and PostgreSQL, then evaluate its performance using Apache JMeter."
pubDate: 2026-12-10
category: "Performance Testing"
tags:
  - FastAPI
  - Python
  - PostgreSQL
  - Apache JMeter
  - API Testing
  - Performance Engineering
coverImage: "./images/fastapi-jmeter-architecture.png"
---


## System Architecture

The application uses a simple architecture consisting of three main components: Apache JMeter, FastAPI, and PostgreSQL.

Each component has a specific responsibility in the performance testing process.

### Architecture Diagram

```text
+----------------------+
|     Apache JMeter    |
|                      |
| Simulates HTTP Users |
+----------+-----------+
           |
           | HTTP Request
           v
+----------------------+
|       FastAPI        |
|                      |
|  REST API Endpoints  |
|  Request Processing  |
+----------+-----------+
           |
           | Database Query
           v
+----------------------+
|     PostgreSQL       |
|                      |
|     Stock Data       |
+----------------------+
```

### How Does It Work?

The application works through the following steps:

**1. Apache JMeter**

Apache JMeter simulates multiple virtual users accessing the Stock Trading API.

It sends HTTP requests to the FastAPI application to measure performance under different workloads.

**2. FastAPI**

FastAPI receives incoming HTTP requests and processes them through the available REST API endpoints.

It handles request validation, application logic, and database interactions.

**3. PostgreSQL**

PostgreSQL stores the stock information used by the application.

When a user requests stock information, FastAPI retrieves the relevant data from PostgreSQL and returns it as an HTTP response.

### Request Flow

The basic request flow is:

1. JMeter sends an HTTP request to FastAPI.
2. FastAPI receives and processes the request.
3. FastAPI queries PostgreSQL for stock information.
4. PostgreSQL returns the requested data.
5. FastAPI sends an HTTP response back to JMeter.
6. JMeter records the response time and other performance metrics.

### Important Implementation Note

This project uses PostgreSQL for stock information, while portfolio holdings and order records are simulated in application memory.

The architecture is designed for learning backend development and API performance testing. It is not intended to represent a production-ready stock trading platform.

## Project Overview

The Stock Trading Performance Lab is a sample backend application designed to demonstrate API development and performance testing.

The application uses FastAPI to provide REST API endpoints and PostgreSQL to store stock market information.

Apache JMeter is used to simulate multiple users sending requests to the API. This helps evaluate how the application performs under concurrent workloads.

### Project Objectives

The main objectives of this project are:

- Build a REST API using Python and FastAPI.
- Integrate PostgreSQL as the database.
- Understand how backend applications process HTTP requests.
- Simulate concurrent users using Apache JMeter.
- Measure API performance using response time, throughput, and error rate.
- Analyze performance test results to identify potential bottlenecks.

### Technology Stack

The following technologies are used in this project:

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | Building REST API endpoints |
| PostgreSQL | Storing stock information |
| Psycopg | Connecting Python with PostgreSQL |
| Apache JMeter | Simulating users and measuring API performance |
| HTML | Presenting performance test reports |

### Why Performance Testing?

An API may work correctly when accessed by a single user, but its performance can change when many users access it simultaneously.

For example, a stock trading application may receive multiple requests to retrieve stock information at the same time.

Performance testing helps us understand:

- How fast the API responds.
- How many requests the application can handle.
- Whether the application returns errors under load.
- How response times change when concurrent users increase.

By using Apache JMeter, we can simulate these conditions and collect performance metrics for further analysis.
### Source Code

The complete source code is available on GitHub:

[Stock Trading Performance Lab](https://github.com/wawan95/stock-trading-performance-lab)


## API Implementation

The Stock Trading API provides several REST API endpoints to manage stock information, retrieve portfolio data, and simulate stock orders.

The backend is built using FastAPI, a Python framework for building REST APIs.

Each endpoint has a specific purpose and uses HTTP methods to handle client requests.

### 1. Available API Endpoints

The application provides the following endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check the API welcome message |
| GET | `/health` | Check API health status |
| GET | `/api/stocks` | Retrieve all available stocks |
| GET | `/api/stocks/{symbol}` | Retrieve stock information by symbol |
| GET | `/api/portfolio/{user_id}` | Retrieve simulated user portfolio |
| GET | `/api/orders` | Retrieve simulated orders |
| POST | `/api/orders` | Submit a simulated stock order |

### 2. Understanding HTTP Methods

The project uses two HTTP methods:

**GET**

GET is used to retrieve information from the API.

For example, when we request:

`GET /api/stocks`

The API retrieves available stock information from PostgreSQL and returns the data in JSON format.

**POST**

POST is used to submit new information to the API.

For example:

`POST /api/orders`

The API receives an order request, validates the input, retrieves the stock price, and creates a simulated order.

### 3. Stock Information Endpoint

**Endpoint:**

`GET /api/stocks`

This endpoint retrieves all available stock information from PostgreSQL.

Example request:

```http
GET http://127.0.0.1:8000/api/stocks
```

Example response:

```json
{
  "total": 2,
  "data": [
    {
      "symbol": "BBCA",
      "name": "Bank Central Asia",
      "price": 9000.0
    },
    {
      "symbol": "BBRI",
      "name": "Bank Rakyat Indonesia",
      "price": 3700.0
    }
  ]
}
```

The response contains the total number of stocks and a list of stock information.

Note: The response above is an illustrative example. Actual stock records and prices depend on the PostgreSQL database.

### 4. Retrieve Stock by Symbol

**Endpoint:**

`GET /api/stocks/{symbol}`

This endpoint retrieves a specific stock using its stock symbol.

Example request:

```http
GET http://127.0.0.1:8000/api/stocks/BBCA
```

If the stock exists, the API returns its symbol, company name, and price.

If the stock does not exist, the API returns:

```json
{
  "detail": "Stock not found"
}
```

HTTP status code: `404 Not Found`.

### 5. Portfolio Endpoint

**Endpoint:**

`GET /api/portfolio/{user_id}`

This endpoint retrieves simulated portfolio information for a specific user.

The response includes:

- User ID.
- Cash balance.
- Stock holdings.
- Total asset value.

The application retrieves current stock prices from PostgreSQL and uses them to calculate the portfolio's total asset value.

Portfolio information itself is stored in application memory rather than PostgreSQL.

### 6. Stock Order Endpoint

The application provides two endpoints for retrieving and submitting simulated orders.

**Retrieve orders:**

`GET /api/orders`

This endpoint returns the list of orders currently stored in application memory.

**Submit a new order:**

`POST /api/orders`

Example request body:

```json
{
  "symbol": "BBCA",
  "side": "BUY",
  "quantity": 100
}
```

The API validates the request using Pydantic.

The validation rules include:

- `symbol`: Stock symbol.
- `side`: Must be either `BUY` or `SELL`.
- `quantity`: Must be greater than 0 and no more than 10,000.

After validation, the application checks whether the stock exists in PostgreSQL.

If the stock exists, the API creates a simulated order containing:

- Order ID.
- Stock symbol.
- Transaction side.
- Quantity.
- Stock price.
- Order status.
- Creation timestamp.

A successful order submission returns HTTP status code `201 Created`.

Important: This endpoint only creates a simulated order. It does not execute a real stock transaction or persist the order in PostgreSQL.

### 7. HTTP Status Codes

The API uses the following HTTP status codes:

| Status Code | Meaning | Example |
|---|---|---|
| 200 | OK | Successful GET request |
| 201 | Created | Successfully submitted an order |
| 404 | Not Found | Stock or user does not exist |
| 422 | Unprocessable Entity | Invalid request data |

FastAPI automatically handles request validation errors using HTTP status code `422`.

### 8. Testing API Endpoints with Swagger UI

FastAPI provides an interactive API documentation interface through Swagger UI.

To access it, start the application and open:

`http://127.0.0.1:8000/docs`

Swagger UI allows developers and testers to:

- View available API endpoints.
- Understand request parameters.
- Submit API requests.
- Inspect JSON responses.
- Verify HTTP status codes.

This interface is useful during development because we can validate the API before running performance tests with Apache JMeter.

## PostgreSQL Database Integration

PostgreSQL is used as the primary database for storing stock information in this project.

The FastAPI application communicates with PostgreSQL through Psycopg, a PostgreSQL database adapter for Python.

This integration allows the API to retrieve stock information directly from the database instead of using hardcoded values.

### 1. Database Configuration

Before connecting the application to PostgreSQL, we need to configure the database credentials.

This project uses environment variables to store database configuration.

The configuration is defined in the `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=stock_trading_lab
DB_USER=postgres
DB_PASSWORD=your_password_here
```

Here is what each variable means:

| Variable | Description |
|---|---|
| DB_HOST | PostgreSQL server address |
| DB_PORT | PostgreSQL connection port |
| DB_NAME | Database name |
| DB_USER | Database username |
| DB_PASSWORD | Database password |

Using environment variables helps separate application configuration from source code.

For security reasons, the actual `.env` file should not be committed to GitHub.

### 2. Database Structure

The database schema is defined in:

`database/schema.sql`

This SQL script is used to create and populate the stock table.

The application uses this table to retrieve stock information through its API endpoints.

To initialize the database, follow these steps:

1. Open PostgreSQL using pgAdmin or psql.
2. Create a database named `stock_trading_lab`.
3. Open the `database/schema.sql` file.
4. Execute the SQL script.
5. Verify that the stock table has been created and populated.

### 3. Connecting FastAPI to PostgreSQL

The database connection logic is maintained separately from the main API implementation.

The project uses Psycopg to establish communication between Python and PostgreSQL.

Separating database operations from API endpoints makes the application easier to maintain and organize.

The general database interaction flow is:

1. FastAPI receives an incoming request.
2. The application executes the required database operation.
3. Psycopg communicates with PostgreSQL.
4. PostgreSQL processes the SQL query.
5. The query result is returned to the application.
6. FastAPI converts the result into an HTTP response.

### 4. Testing the Database Connection

Before starting the performance test, we need to make sure that PostgreSQL is accessible.

This project provides a database connection test script:

`test_db.py`

Run the following command:

```bash
python test_db.py
```

A successful connection should display a message similar to:

```text
PostgreSQL connection successful!
```

This verification helps ensure that the database is available before running the API application.

### 5. Database Integration in Performance Testing

Database integration is an important part of API performance testing.

When JMeter sends a request to retrieve stock information, FastAPI communicates with PostgreSQL to execute the required query.

The overall process is:

1. JMeter sends an HTTP request.
2. FastAPI receives the request.
3. The application queries PostgreSQL.
4. PostgreSQL returns the requested stock information.
5. FastAPI sends the response back to JMeter.
6. JMeter records the response time.

This means that the measured API response time includes the time spent processing the request and interacting with the database.

### 6. Important Database Design Considerations

Database performance can affect overall API performance.

Some factors that may influence database response time include:

- SQL query efficiency.
- Database indexing.
- Connection management.
- Number of concurrent database requests.
- Database server resources.

These factors should be considered when analyzing API performance results.

In this project, PostgreSQL is used to provide stock information for the sample trading API. Portfolio holdings and order records are simulated in application memory rather than stored in PostgreSQL.

## Apache JMeter Configuration

Apache JMeter is used to simulate multiple users accessing the Stock Trading API simultaneously.

In this project, JMeter sends HTTP requests to the FastAPI application to evaluate how the API responds under a simulated workload.

### 1. Test Plan Configuration

The test plan is configured using a JMeter `.jmx` file.

The main configuration is:

| Configuration | Value |
|---|---|
| Test Plan | Stock API - Load Test |
| Number of Threads | 30 |
| Ramp-up Period | 5 seconds |
| Loop Count | 10 |
| Total Requests | 300 |
| HTTP Method | GET |
| Target Endpoint | `/api/stocks/BBCA` |

### 2. Understanding Virtual Users

In JMeter, a thread represents a virtual user.

For this test, we configure 30 threads, meaning JMeter simulates up to 30 concurrent users executing the test.

Each virtual user sends 10 HTTP requests to the API.

The total number of requests can be calculated as follows:

Total Requests = Number of Threads × Loop Count

Total Requests = 30 × 10 = 300

Therefore, the test plan generates 300 request samples.

### 3. Understanding Ramp-up Period

The ramp-up period determines how long JMeter takes to start all virtual users.

In this project, the ramp-up period is configured to 5 seconds.

This means JMeter gradually starts 30 virtual users over approximately 5 seconds instead of starting all users at exactly the same time.

Ramp-up is useful for simulating a gradual increase in application traffic.

### 4. HTTP Request Configuration

The test plan contains one HTTP Request sampler.

The request configuration is:

| Parameter | Value |
|---|---|
| Protocol | HTTP |
| Server | 127.0.0.1 |
| Port | 8000 |
| Method | GET |
| Path | `/api/stocks/BBCA` |

The endpoint retrieves stock information for BBCA from the Stock Trading API.

The request uses HTTP GET because the objective is to retrieve existing stock information without modifying database records.

### 5. Response Assertion

A Response Assertion is added to validate the HTTP response code.

The expected response code is:

`200 OK`

This assertion helps verify that the API successfully handles the request.

If the response code does not match the expected value, JMeter marks the sample as unsuccessful.

This is important because performance testing should evaluate both response time and request correctness.

A fast response is not considered successful if the API returns an unexpected error.

### 6. JMeter Result Listeners

The test plan includes two result listeners:

**Aggregate Report**

Aggregate Report provides a summary of performance metrics, including:

- Average response time.
- Minimum response time.
- Maximum response time.
- Throughput.
- Error percentage.
- Response time percentiles.

These metrics help evaluate the overall API performance.

**View Results Tree**

View Results Tree provides detailed information about individual HTTP requests and responses.

It is useful for debugging and checking whether the API returns the expected response.

However, View Results Tree should generally be disabled during larger performance tests because storing detailed request and response information can consume additional system resources.

### 7. Running the Performance Test

To execute the test plan, open Apache JMeter and load the following file:

`jmeter/stock-api-postgresql-test.jmx`

Before running the test, make sure that:

1. PostgreSQL is running.
2. The FastAPI application is running.
3. The stock information is available in the database.
4. The API can successfully respond to a GET request.

Once everything is ready, start the test plan.

JMeter will simulate 30 virtual users and generate up to 300 HTTP request samples.

The results can then be analyzed using the Aggregate Report and other reporting tools.

### 8. Test Configuration Summary

This test focuses on retrieving stock information through a single GET endpoint.

It provides a basic load testing scenario for understanding how the Stock Trading API performs under concurrent requests.

The test configuration is designed for a controlled local development environment and should not be interpreted as a production capacity benchmark.

### Database Connection Implementation

The application uses a dedicated Python function called `get_db_connection()` to establish a connection to PostgreSQL.

The function uses Psycopg to connect to the database based on environment variables.

This approach keeps database credentials outside the application source code.

The current implementation creates a new database connection whenever the function is called.

It does not show a connection pool implementation. Connection pooling could be explored as a future optimization when evaluating database performance under higher workloads.

## Performance Test Scenarios

The performance test was designed to evaluate how the Stock Trading API responds when multiple virtual users send requests concurrently.

For the initial experiment, Apache JMeter was configured with 30 virtual users accessing the stock detail endpoint.

### Load Test Configuration

The test used the following configuration:

| Configuration | Value |
|---|---|
| Virtual Users (Threads) | 30 |
| Ramp-up Period | 5 seconds |
| Loop Count | 10 |
| HTTP Method | GET |
| Endpoint | `/api/stocks/BBCA` |
| Expected HTTP Status | 200 |
| Total Expected Requests | 300 |

### Understanding the Test Configuration

**1. Virtual Users: 30**

The test simulates 30 virtual users sending requests to the API.

Each virtual user represents a simulated client interacting with the application.

**2. Ramp-up Period: 5 Seconds**

JMeter gradually starts the 30 virtual users over approximately 5 seconds.

This helps simulate users accessing the application within a short period rather than starting all users at exactly the same moment.

**3. Loop Count: 10**

Each virtual user repeats the HTTP request 10 times.

With 30 virtual users and 10 iterations, the expected total number of requests is:

`30 users × 10 iterations = 300 requests`

**4. HTTP Request: GET /api/stocks/BBCA**

The test focuses on retrieving stock information for the BBCA stock symbol.

This endpoint is useful for evaluating the API's response time when retrieving stock data from the PostgreSQL database.

**5. Response Assertion: HTTP 200**

A Response Assertion checks whether the API returns HTTP status code 200.

If the response code does not match the expected value, JMeter marks the sample as unsuccessful.

### Test Scope and Limitations

This experiment focuses on a single GET endpoint. It does not represent a complete stock trading transaction because it does not include user authentication, order submission, or payment processing.

The test also runs against a local API server using `127.0.0.1:8000`. Therefore, the results represent performance under the local testing environment, not the production capacity of a real stock trading platform.

This initial experiment provides a baseline for understanding API response time, request throughput, and error rate under a controlled load.

## 9. Performance Test Results and Analysis

After configuring the JMeter test plan, I executed the performance test against the Stock Trading API.

The test used 30 virtual users with a 5-second ramp-up period. Each virtual user executed the test 10 times, resulting in 300 total requests.

### 9.1 Test Results

The following metrics summarize the reported test results:

| Metric | Result |
|---|---:|
| Virtual Users | 30 |
| Total Requests | 300 |
| Average Response Time | 66.34 ms |
| 95th Percentile (P95) | 157 ms |
| Throughput | 57.01 requests/second |
| Error Rate | 0% |

### 9.2 JMeter Dashboard Overview

Apache JMeter generates an HTML Dashboard Report to provide a visual overview of the performance test results.

The dashboard includes APDEX, request summary, statistical information, and error details.

![Apache JMeter Dashboard Overview](./images/jmeter-dashboard-overview.png)

*Apache JMeter HTML Dashboard Overview showing the performance test summary and statistics.*

This dashboard provides a convenient way to review the overall test results and identify potential performance issues.

### 9.3 Understanding the Results

**Average Response Time: 66.34 ms**

The average response time represents the average time taken by the API to respond to requests.

In this test, the API responded in approximately 66 milliseconds on average.

**95th Percentile (P95): 157 ms**

The P95 value means that 95% of requests completed within 157 milliseconds or less.

This metric is useful because it helps identify slower responses that might not be visible when looking only at the average response time.

**Throughput: 57.01 requests/second**

Throughput measures how many requests the API processed per second during the test.

The reported throughput was approximately 57 requests per second.

**Error Rate: 0%**

The error rate represents the percentage of requests that failed during the test.

A 0% error rate indicates that no failed requests were recorded in this test.

### 9.4 Performance Analysis

Based on these results, the API demonstrated a relatively fast response time under the tested workload.

The average response time was 66.34 ms, while the P95 response time was 157 ms. The test also reported a 0% error rate.

However, these results should be interpreted within the scope of the test configuration.

The test focused on a single GET endpoint:

`GET /api/stocks/BBCA`

It does not represent the performance of the entire stock trading application or a production environment.

Further testing with different virtual user levels, longer test durations, and multiple API endpoints would provide a more comprehensive understanding of system performance.

It is also important to monitor server resources and database performance to identify potential bottlenecks under higher workloads.

## 10. Conclusion

This project demonstrates how to build a simple Stock Trading API using FastAPI and PostgreSQL, then evaluate its performance using Apache JMeter.

Throughout this project, I explored several important areas of backend development and performance engineering, including:

- Building RESTful API endpoints using FastAPI.
- Connecting a Python application to PostgreSQL using Psycopg.
- Managing database configuration through environment variables.
- Creating performance test scenarios using Apache JMeter.
- Measuring key performance metrics such as response time, throughput, and error rate.
- Analyzing API performance under a simulated concurrent workload.

The performance test results showed an average response time of 66.34 ms, a P95 response time of 157 ms, a throughput of approximately 57.01 requests per second, and a 0% error rate under the tested configuration of 30 virtual users.

Although the results provide an initial performance baseline, there are several opportunities to improve the project further:

- Implement database connection pooling.
- Add more API endpoints to the JMeter test plan.
- Test different concurrency levels.
- Perform stress testing and endurance testing.
- Integrate monitoring tools such as Grafana and Prometheus.
- Analyze application and database bottlenecks under higher workloads.

Overall, this project helped me understand the relationship between backend API development, database integration, and performance testing.

It also provided practical experience in using Apache JMeter to evaluate API performance and interpret performance testing metrics.

**Project Repository:** [Stock Trading API Performance Testing Lab](https://github.com/wawan95/stock-trading-performance-lab)
