
# Freelance Automation - Playwright Framework

## Project Overview

This project is an End-to-End Automation Testing Framework
developed using Playwright with JavaScript.

The framework follows the Page Object Model (POM) design
pattern with custom fixtures, reusable utilities,
externalized test data and Allure reporting.

## Application Under Test

https://freelance-learn-automation.vercel.app/

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- Custom Fixtures
- Faker.js
- Dotenv
- JSON
- Allure Reporting
- Git and GitHub
- Visual Studio Code

## Project Structure

```
FreelanceAutomation/
├── pages/
│   ├── SignupPage.js
│   ├── LoginPage.js
│   ├── HomePage.js
│   ├── CoursePage.js
│   ├── CartPage.js
│   ├── PractisePage.js
│   └── LogoutPage.js
├── tests/
│   ├── signup.spec.js
│   ├── login.spec.js
│   ├── course.spec.js
│   ├── practise.spec.js
│   └── logout.spec.js
├── fixtures/
│   └── testFixtures.js
├── utils/
│   ├── dataUtils.js
│   ├── loginUtils.js
│   └── screenshotUtils.js
├── test-data/
│   └── testData.json
├── docs/
│   └── images/
├── .env.example
├── .gitignore
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Framework Design

- **Page Object Model:** Separate page classes containing
  locators, actions and verification methods.

- **Custom Fixtures:** Reusable page objects and test data
  provided to test cases through Playwright fixtures.

- **Externalized Configuration:** Application base URL
  maintained in the .env file using dotenv.

- **Externalized Test Data:** Test data maintained in
  JSON format.

- **Reusable Utilities:** Common methods for login,
  screenshot capture and reading test data.

- **Dynamic Test Data:** Faker.js is used to generate
  unique registration data.

- **Failure Handling:** Automatic screenshots, videos
  and traces are captured on test failures.

- **Reporting:** Playwright HTML and Allure reports
  provide detailed test execution results.

## Test Scenarios

| Module | Test Scenario |
|--------|---------------|
| Signup | Verify user registration |
| Login | Verify valid login |
| Login | Verify invalid login |
| Course | Verify course selection |
| Cart | Verify add to cart functionality |
| Enrollment | Verify course enrollment and order ID |
| Practise | Verify enable field functionality |
| Practise | Verify hide and show functionality |
| Practise | Verify double-click functionality |
| Practise | Verify right-click functionality |
| Practise | Verify drag and drop functionality |
| Logout | Verify successful logout |


## Author

Jifna A J

QA Analyst | Playwright Automation Testing

## GitHub Repository

https://github.com/anfijaj/FreelanceAutomation
