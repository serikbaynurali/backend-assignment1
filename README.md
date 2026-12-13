# Assignment 1: Server-Side Programming Fundamentals with Node.js
## BMI Calculator with Routing in Node.js

**Student Name:** Serikbay Nurali  
**Group:** SE-2511  
**Course:** Server-Side Programming / Web Development  

---

## 1. Objective

The objective of this project is to design and implement a Body Mass Index (BMI) Calculator web service using **Node.js** and **Express.js**. This application demonstrates fundamental backend concepts including HTTP routing (`GET` and `POST`), request body parsing via middleware, serving static assets, client-side and server-side input validation, and dynamically rendering color-coded health category feedback on a responsive user interface.

---

## 2. Technologies Used

* **Runtime Environment:** Node.js
* **Web Framework:** Express.js
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
* **Version Control:** Git & GitHub

---

## 3. Project Structure

bmi-calculator/
├── public/
│   ├── bmi.html        # Frontend structure, input form, and asynchronous fetch logic
│   └── style.css       # Clean responsive layout and color-coded result styles
├── screenshots/        # Documentation screenshots for each implementation stage
├── server.js           # Express server configuration, routing, validation, and BMI logic
├── package.json        # Project metadata and dependencies
├── .gitignore          # Excludes node_modules from version control
└── README.md           # Complete project report and documentation

---

## 4. Step-by-Step Implementation

### Step 1: Project Initialization & Express Setup
Initialized a new Node.js project using `npm init -y` to generate `package.json`, installed the Express framework via `npm install express`, and configured `.gitignore` to exclude `node_modules`.

![Step 1 - Project Setup](screenshots/step1_setup.png)

---

### Step 2: Express Server & Routing Configuration (`server.js`)
Set up an Express server running on port `3000`. Configured `express.urlencoded({ extended: true })` middleware to parse URL-encoded form submissions into `req.body` and `express.static('public')` to serve static files. Implemented two primary endpoints:
* **`GET /`**: Delivers `public/bmi.html` containing the BMI calculator form.
* **`POST /calculate-bmi`**: Extracts `weight` and `height` from `req.body`, performs strict server-side validation (`Number.isFinite` and `> 0`), calculates BMI using the standard formula BMI = weight (kg) / height (m)^2, determines the corresponding health category, and returns a structured JSON response.

![Step 2 - Server Logic](screenshots/step2_server.png)

---

### Step 3: Frontend Form & Color-Coded Styling (`bmi.html` & `style.css`)
Created a responsive user interface in `public/bmi.html` styled with `public/style.css`. Implemented client-side JavaScript validation to alert users immediately on invalid entries and used the `fetch` API to submit form data asynchronously without full-page reloads. Applied distinct visual color indicators based on the calculated BMI range:
* **Underweight** (BMI < 18.5): Blue
* **Normal weight** (18.5 <= BMI < 25): Green
* **Overweight** (25 <= BMI < 30): Yellow
* **Obese** (BMI >= 30): Red

![Step 3 - User Interface](screenshots/step3_ui.png)

---

### Step 4: Testing & Validation
Verified application accuracy and error handling across all BMI categories and edge cases:

1. **Normal Weight Test (`weight: 70 kg`, `height: 1.75 m`)** — Returns `BMI: 22.86` highlighted in **green**.
2. **Overweight / Obese Test (`weight: 95 kg`, `height: 1.75 m`)** — Returns `BMI: 31.02` highlighted in **red**.
3. **Invalid Input Test (`weight: -5` or `0`)** — Blocked by validation with a clear warning message (`400 Bad Request` on the server).

![Normal Weight Result](screenshots/step4_normal.png)
![Overweight or Obese Result](screenshots/step4_obese.png)
![Validation Error](screenshots/step4_error.png)

---

## 5. How to Run Locally

1. **Clone the repository:**
   git clone (https://github.com/serikbaynurali/backend-assignment1)
   cd bmi-calculator

2. **Install dependencies:**
   npm install

3. **Start the server:**
   node server.js

4. **Access the application:**  
   Open a web browser and visit `http://localhost:7000`.

---

## 6. Summary & Reflection

Building this BMI Calculator provided hands-on experience with core server-side development concepts in Node.js and Express.js. I learned how client-server communication operates via HTTP `GET` and `POST` methods, why middleware such as `express.urlencoded` is essential for parsing incoming form payloads, and how separating static frontend files (`public/bmi.html` and `public/style.css`) from backend routing logic (`server.js`) leads to cleaner, modular code architecture. Additionally, implementing both client-side and server-side validation reinforced best practices for handling untrusted user input safely and reliably.
