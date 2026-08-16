# AuthAPI-TestSuite

A comprehensive API test automation suite for testing authentication endpoints. Built with Java, REST Assured, and TestNG.

## 🎯 Project Overview

This project automates testing of authentication API endpoints including:
- **User Registration** - Create new user accounts
- **User Login** - Authenticate users with credentials
- **Error Handling** - Validate error scenarios (duplicate username, invalid credentials)

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Java | 17 | Programming language |
| Maven | 3.9.16 | Build & Dependency Management |
| TestNG | 7.11.0 | Test Framework |
| REST Assured | 5.5.1 | API Testing Library |
| GSON | 2.12.1 | JSON Serialization |
| JavaFaker | 1.0.2 | Test Data Generation |
| Hamcrest | - | Assertion Matchers |
| Node.js | 22.9.0 | Mock API Server |
| Express | 4.18.2 | Mock API Framework |

## 📋 Project Structure

```
AuthAPI-TestSuite/
├── src/test/java/com/APIAutomation/
│   ├── base/
│   │   ├── Base.java                 # Core HTTP configuration & reusable methods
│   │   └── AuthenticationService.java # API endpoint wrappers
│   ├── test/
│   │   └── TestExhecution.java       # 4 test cases
│   ├── payload/
│   │   ├── RequestPayload.java       # Request body model
│   │   └── ResponseBody.java         # Response body model
│   └── utilities/
│       └── Listner.java              # TestNG event listener
├── pom.xml                           # Maven configuration
├── testng.xml                        # TestNG suite configuration
├── mock-server.js                    # Node.js mock API server
├── package.json                      # Node.js dependencies
└── README.md                         # This file
```

## 🚀 Getting Started

### Prerequisites

- **Java Development Kit (JDK)** - Version 17 or higher
  ```bash
  java -version
  ```

- **Apache Maven** - Version 3.6+ 
  ```bash
  mvn -version
  ```

- **Node.js** - Version 14+ (for mock API server)
  ```bash
  node --version
  npm --version
  ```

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd AuthAPI-TestSuite
   ```

2. **Install Maven dependencies**
   ```bash
   mvn clean install
   ```

3. **Install Node.js dependencies for mock server**
   ```bash
   npm install
   ```

## ▶️ Running Tests

### Option 1: Run All Tests

**Terminal 1 - Start Mock API Server:**
```bash
npm start
```

**Terminal 2 - Run Test Suite:**
```bash
mvn test
```

### Option 2: Run Specific Test Class
```bash
mvn test -Dtest=TestExhecution
```

### Option 3: Run Specific Test Method
```bash
mvn test -Dtest=TestExhecution#Login_valid_Credentials
```

## ✅ Test Cases

| # | Test Name | Endpoint | Purpose | Expected Status |
|---|-----------|----------|---------|-----------------|
| 1 | Successful_User_Registration | POST /api/auth/signup | Register new user with valid data | 201 |
| 2 | Registration_with_Existing_Username | POST /api/auth/signup | Reject duplicate username | 400 |
| 3 | Login_valid_Credentials | POST /api/auth/login | Login with correct credentials | 200 |
| 4 | Login_Invalid_Credentials | POST /api/auth/login | Reject invalid credentials | 401 |

## 📊 Test Results

```
Tests run: 4
Failures: 0
Errors: 0
Skipped: 0

✅ BUILD SUCCESS
```

## 🏗️ Architecture & Design Patterns

### Layered Architecture

```
Test Layer (TestExhecution.java)
       ↓
Service Layer (AuthenticationService.java)
       ↓
Base Layer (Base.java)
       ↓
REST Assured HTTP Client
```

### Key Design Principles

1. **Separation of Concerns** - Each layer has a single responsibility
2. **DRY (Don't Repeat Yourself)** - Reusable base methods
3. **Page Object Model** - Service classes encapsulate API endpoints
4. **Data-Driven Testing** - JavaFaker generates dynamic test data
5. **Event Listeners** - TestNG listeners for test lifecycle hooks

## 📝 Code Examples

### Creating a Test

```java
@Test(description = "My Test Description")
public void myTestMethod() {
    // Arrange - Prepare test data
    RequestPayload payload = new RequestPayload();
    payload.setUsername("testuser");
    payload.setPassword("password123");
    
    // Act - Call API
    Response response = authenticationService.Login(payload);
    
    // Assert - Validate response
    response.then()
        .statusCode(200)
        .body("success", equalTo(true));
}
```

### Creating a Service

```java
public class MyService extends Base {
    private static final String BASE_PATH = "/api/my-endpoint/";
    
    public static Response myMethod(Object payload) {
        return POST(payload, BASE_PATH + "action");
    }
}
```

### Creating a Payload Model

```java
public class MyPayload {
    private String field1;
    private int field2;
    
    // Getters and Setters
    public String getField1() { return field1; }
    public void setField1(String field1) { this.field1 = field1; }
}
```

## 🔧 Mock API Server Details

The mock API server simulates the authentication endpoints:

**Server URL:** `http://localhost:3000`

**Endpoints:**
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

**Pre-seeded Users:**
- Username: `Admin`, Password: `Admin@1234`
- Username: `name` (for duplicate username testing)

## 📈 Extending the Framework

### Add a New Service

1. Create a new service class extending `Base`:
```java
public class ProductService extends Base {
    private static final String BASE_PATH = "/api/products/";
    
    public static Response getProduct(String id) {
        return GET(BASE_PATH + id);
    }
}
```

2. Add tests for the new service in `TestExhecution.java`

### Add a New Test

1. Define test payload model in `payload/` package
2. Create service class wrapping API calls
3. Write test method in `TestExhecution.java`
4. Add to `testng.xml` suite configuration

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Tests fail with "Connection refused" | Make sure mock server is running (`npm start`) |
| Maven not found | Add Maven bin to PATH: `C:\tools\apache-maven-3.9.16\apache-maven-3.9.16\bin` |
| Port 3000 already in use | Stop other processes: `netstat -ano \| findstr :3000` |
| Tests timeout | Increase timeout in Base.java or check network |

## 📚 Resources

- [REST Assured Documentation](https://rest-assured.io/)
- [TestNG Documentation](https://testng.org/)
- [Maven Documentation](https://maven.apache.org/)
- [Express.js Documentation](https://expressjs.com/)

## 👤 Author

Created as an API test automation practice project.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Last Updated:** August 16, 2026
