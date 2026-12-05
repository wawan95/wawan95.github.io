---
title: "Basic HTTP Performance Testing Using Grafana k6: A Practical Tutorial"
description: "A practical guide to HTTP performance testing with Grafana k6. Learn to create test scripts, measure response times, validate HTTP responses, and analyze performance metrics."
pubDate: 2026-12-05
category: "QA Automation"
tags:
  - Grafana k6
  - Performance Testing
  - Load Testing
  - QA Automation
  - JavaScript
coverImage: "./images/performance-test-report.png"
---
## Introduction

Performance is an important aspect of web application quality. A website should not only function correctly but also provide a reliable and responsive experience when users access it.

In this tutorial, we will explore how to perform basic HTTP performance testing using **Grafana k6**, an open-source load testing tool.

As a practical example, I will use my personal website, [sugengkurniawan.web.id](https://sugengkurniawan.web.id/), as the testing target. The project focuses on evaluating HTTP response times and validating the availability of three pages: the homepage, blog page, and an article page.

Throughout this tutorial, we will learn how to:

- Create HTTP performance test scripts using JavaScript and Grafana k6.
- Configure Virtual Users (VUs), test duration, and test stages.
- Measure HTTP response times and validate HTTP status codes.
- Understand performance metrics such as Average Response Time and P95 latency.
- Generate JSON test summaries.
- Build an HTML performance dashboard and export test reports to PDF.

By the end of this tutorial, you will understand the fundamentals of HTTP performance testing and how to present test results in a structured report.

**Note:** This is a beginner-level project focused on HTTP response performance and basic validation under low-load conditions. It is not intended to measure high-load capacity or backend performance.

## 1. What Is Grafana k6?

[Grafana k6](https://grafana.com/docs/k6/latest/) is an open-source load testing tool designed to evaluate the performance and reliability of applications and APIs.

It allows testers and developers to simulate virtual users accessing an application and measure how the system responds under different testing conditions.

Unlike browser-based testing tools, k6 primarily focuses on protocol-level performance testing. For HTTP testing, it sends requests directly to the target endpoints without rendering web pages in a browser.

Some important features include:

- **JavaScript-based scripting:** Write test scenarios using JavaScript.
- **Virtual Users (VUs):** Simulate users accessing an application concurrently.
- **Performance metrics:** Collect response times, request counts, and other measurements.
- **Checks:** Validate expected conditions, such as HTTP status codes.
- **Thresholds:** Define performance expectations that determine whether a test passes or fails.

These capabilities make k6 useful for basic performance testing as well as more advanced load testing scenarios.

## 2. Project Overview

For this project, I created a simple HTTP performance testing suite using Grafana k6.

The target application is my personal website:

**Website:** [https://sugengkurniawan.web.id/](https://sugengkurniawan.web.id/)

The test suite evaluates three website pages:

| Page | URL |
|---|---|
| Homepage | `/` |
| Blog | `/blog/` |
| Article | `/blog/python-excel-to-pdf-automation/` |

The project includes three main test scripts:

- **single-page-test.js:** Tests the response performance of an individual article page.
- **multi-page-test.js:** Tests the homepage, blog page, and article page in one test execution.
- **load-test.js:** Simulates a small number of virtual users accessing the homepage.

The project also generates JSON summaries and provides an HTML dashboard to present the results.

### Project Structure

The repository has the following structure:

```text
grafana-k6-http-performance-testing/
|
|-- scripts/
|   |-- load-test.js
|   |-- multi-page-test.js
|   |-- single-page-test.js
|
|-- reports/
|   |-- homepage-summary.json
|   |-- blog-summary.json
|   |-- article-summary.json
|
|-- screenshots/
|
|-- report.html
|-- README.md
|-- .gitignore
```

**GitHub Repository:** [grafana-k6-http-performance-testing](https://github.com/wawan95/grafana-k6-http-performance-testing)

## 3. Understanding the Test Scenarios

Before executing performance tests, it is important to understand several basic concepts.

### Virtual Users (VUs)

A Virtual User represents a simulated user executing a test scenario.

For example:

- 1 VU represents one simulated user.
- 3 VUs represent three simulated users running concurrently.

Increasing the number of VUs allows us to observe how response times behave as more users access the application.

However, a small number of VUs should not be interpreted as a comprehensive capacity test.

### Test Duration

Test duration defines how long a test scenario runs.

For example, a 20-second test runs for approximately 20 seconds, depending on the scenario and execution configuration.

### Test Stages

Stages allow us to gradually increase or decrease the number of virtual users during a test.

This project uses the following configuration in its staged scenarios:

```javascript
stages: [
  { duration: '10s', target: 1 },
  { duration: '10s', target: 3 },
  { duration: '10s', target: 0 },
],
```

The configuration represents three phases:

1. **Ramp-up:** Increase the number of virtual users to 1 over 10 seconds.
2. **Increase load:** Increase the number of virtual users to 3 over the next 10 seconds.
3. **Ramp-down:** Gradually reduce the number of virtual users to 0 over 10 seconds.

This provides a simple way to observe application response behavior during a small load variation.

### Think Time

Think time is the waiting period between iterations of a virtual user's activity.

In k6, this can be implemented using the `sleep()` function.

For example:

```javascript
sleep(2);
```

This adds a two-second pause before the virtual user continues to the next iteration.

Think time helps make simulated activity less aggressive than sending requests continuously without a pause.

## 4. Prerequisites and Installation

Before running the project, prepare the following environment.

### Software Requirements

- Windows, Linux, or macOS.
- Grafana k6 installed.
- A code editor such as Visual Studio Code.
- Basic knowledge of JavaScript and HTTP requests.
- An accessible website or API to use as a testing target.

### Installing Grafana k6

Follow the official installation instructions:

[Grafana k6 Installation Guide](https://grafana.com/docs/k6/latest/set-up/install-k6/)

For Windows users, k6 can be installed using Windows Package Manager:

```powershell
winget install k6 --source winget
```

After installation, verify that k6 is available:

```powershell
k6 version
```

If the installation is successful, the terminal displays the installed k6 version.

### Clone the Repository

Download the project from GitHub:

```bash
git clone https://github.com/wawan95/grafana-k6-http-performance-testing.git
```

Navigate to the project directory:

```bash
cd grafana-k6-http-performance-testing
```

## 5. Understanding the k6 Test Scripts

The project contains three JavaScript test scripts. Each script serves a different testing purpose.

### A. Single-Page Performance Test

The `single-page-test.js` script focuses on testing one article page.

The test configuration uses:

- 1 Virtual User.
- 20 seconds of test duration.
- HTTP GET requests.
- Response time measurement.
- Basic response validation.

A simplified example of an HTTP request and validation in k6 looks like this:

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  const response = http.get(
    'https://sugengkurniawan.web.id/blog/python-excel-to-pdf-automation/'
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response has body': (r) => r.body && r.body.length > 0,
  });

  sleep(2);
}
```

The script sends an HTTP GET request to the target URL.

The `check()` function validates two conditions:

- The HTTP response status is 200.
- The response body is not empty.

The `sleep(2)` function adds a two-second pause between iterations.

### B. Multi-Page Performance Test

The `multi-page-test.js` script evaluates three different website pages in one test execution.

It uses k6's `group()` function to organize requests into separate testing groups.

This makes it easier to identify which page is being tested and compare the results.

The script also uses custom Trend metrics to collect response-time measurements for individual pages.

Separate metrics can be used for:

- Homepage response time.
- Blog page response time.
- Article page response time.

The staged configuration allows the test to increase the virtual user count gradually from 1 to 3 before ramping down.

### C. Load Test

The `load-test.js` script focuses on the homepage.

It uses the same staged approach:

```javascript
stages: [
  { duration: '10s', target: 1 },
  { duration: '10s', target: 3 },
  { duration: '10s', target: 0 },
],
```

The script measures HTTP request performance while the number of virtual users changes.

It also validates the response status and response body.

The purpose is to observe basic response behavior under a small simulated load.

## 6. Running the Performance Tests

After preparing the environment and reviewing the scripts, we can execute the tests from the project directory.

### Run the Single-Page Test

```bash
k6 run scripts/single-page-test.js
```

### Run the Multi-Page Test

```bash
k6 run scripts/multi-page-test.js
```

### Run the Load Test

```bash
k6 run scripts/load-test.js
```

After execution, k6 displays a summary in the terminal.

The summary includes several important metrics, such as:

- Number of HTTP requests.
- Request duration.
- Number of checks passed and failed.
- Number of iterations.
- Virtual user information.

### Test Execution Result

The following screenshot shows an example of the k6 test execution output from this project.

![Grafana k6 Test Execution Result](./images/grafana-k6-test-execution.png)

The terminal output provides an initial overview of the test execution and helps identify whether the requests and validation checks completed successfully.

## 7. Understanding Test Results and Metrics

After executing the tests, it is important to understand the metrics collected by k6.

Here are some of the key metrics used in this project.

### HTTP Requests

`http_reqs` represents the total number of HTTP requests generated during the test.

A higher request count generally means that more requests were sent to the target application.

### HTTP Request Duration

`http_req_duration` measures the time required to complete an HTTP request.

It includes several timing components, such as:

- Sending the request.
- Waiting for the response.
- Receiving the response.

This metric is useful for understanding how quickly the target application responds to HTTP requests.

### Average Response Time

Average response time represents the arithmetic mean of the measured request durations.

It provides a general overview of response performance, although it may not fully represent slower individual requests.

### P95 Latency

P95, or the 95th percentile, represents the response-time value below which approximately 95% of the measured requests completed.

For example, a P95 value of 500 ms means approximately 95% of the measured requests completed within 500 ms.

P95 is useful because it provides additional insight into slower requests that may not be visible from the average response time alone.

### Checks

The `checks` metric shows the results of validation conditions defined in the test scripts.

For example:

- HTTP status is 200.
- Response body is not empty.

A successful check indicates that the corresponding condition was satisfied.

**Important:** A passing check does not automatically mean that an application meets a performance target. Performance thresholds must be defined separately when required.

## 8. Creating an HTML Performance Dashboard

The default k6 terminal summary is useful for reviewing test execution, but it may not be the most convenient format for presenting results.

To make the results easier to understand, this project includes a custom HTML performance dashboard.

The dashboard reads the JSON summary files generated by the test scripts and presents the results in a visual format.

It includes:

- Total HTTP requests.
- Failed requests.
- Average response time.
- P95 response time.
- Response-time comparisons across tested pages.
- Charts and detailed performance information.

The dashboard uses HTML, CSS, and JavaScript to display the collected data.

### Viewing the Dashboard Locally

Because the dashboard reads JSON files using JavaScript `fetch()`, it should be opened through a local HTTP server rather than directly using the `file://` protocol.

For example, using Python:

```bash
python -m http.server 8000
```

Then open the following address in your browser:

```text
http://localhost:8000/report.html
```

Make sure the local server is started from the project directory so the dashboard can access the report files.

### Performance Test Report

The following screenshot shows the HTML dashboard generated by the project.

![Grafana k6 Performance Test Report](./images/performance-test-report.png)

The dashboard provides a consolidated view of the test results, making it easier to compare the response performance of the tested pages.

## 9. Reviewing the Test Results

Based on the recorded test summaries in this project, the results are as follows:

| Metric | Result |
|---|---:|
| Total HTTP Requests | 29 |
| Failed Requests | 0 |
| Average Response Time | 142.08 ms |
| Checks Passed | 58 |
| Checks Failed | 0 |

### Response Time by Page

| Page | Requests | Average Response Time | P95 |
|---|---:|---:|---:|
| Homepage | 9 | 211.28 ms | 386.34 ms |
| Blog | 10 | 185.93 ms | 521.69 ms |
| Article | 10 | 35.94 ms | 41.94 ms |

The recorded results show that all 29 HTTP requests completed without reported request failures, and all 58 validation checks passed.

The article page recorded the lowest average response time among the three tested pages.

The blog page recorded the highest P95 value, indicating that its slower requests took longer than those of the other tested pages.

The overall average response time of 142.08 ms is calculated across the recorded requests. The dashboard's overall P95 display represents the highest page-level P95 value, rather than a statistically combined percentile across all requests.

These results describe the behavior observed during this particular test execution. They should not be treated as a guarantee of future performance or as evidence of high-load capacity.

## 10. Exporting the Performance Report to PDF

In addition to the HTML dashboard, the project provides a PDF export feature.

This makes it easier to save and share the performance test results as a document.

The dashboard includes functionality to export the report using JavaScript libraries:

- **html2canvas:** Captures the dashboard content as an image.
- **jsPDF:** Generates a PDF document from the captured content.

The PDF report can be useful for:

- Technical documentation.
- Personal project portfolios.
- Performance test evidence.
- Sharing test results with other team members.

The exported PDF provides a more portable version of the dashboard that can be reviewed without opening the local development environment.

## 11. Conclusion

Grafana k6 provides a practical way to perform basic HTTP performance testing using JavaScript.

Through this project, we explored how to create test scripts, simulate virtual users, validate HTTP responses, collect performance metrics, and present test results using a custom HTML dashboard.

The project also demonstrates how performance test results can be stored as JSON files and exported into PDF reports for documentation and presentation purposes.

Although this project focuses on a relatively small testing scenario, it provides a useful foundation for understanding performance testing concepts and working with k6.

Possible future improvements include:

1. Increasing virtual users and test duration for more comprehensive load scenarios.
2. Adding performance thresholds to define measurable acceptance criteria.
3. Integrating k6 with Grafana for real-time monitoring and visualization.
4. Testing additional pages and API endpoints.
5. Integrating performance tests into a CI/CD pipeline.
6. Monitoring server-side metrics such as CPU and memory usage through suitable monitoring tools.

**Explore the source code:**



<p>
  <strong>Explore the source code:</strong>
</p>

<p>
  <a
    href="https://github.com/wawan95/grafana-k6-http-performance-testing"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub Repository: grafana-k6-http-performance-testing
  </a>
</p>

---

*This project is part of my personal learning and QA automation portfolio. I will continue exploring performance testing, automation, and software quality engineering through practical projects and technical implementations.*