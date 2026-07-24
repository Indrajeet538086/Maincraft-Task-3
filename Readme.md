# Miancrafts Full-Stack Web Development Internship - Task 3

## 📌 Project Overview

This repository contains the completion of **Task 3** for the Full-Stack Web Development Internship at Miancrafts. This task expands the multi-page platform by integrating dynamic JavaScript client-side form validation, browser persistent storage via `localStorage`, and dynamic DOM generation to display saved contact submissions on a dedicated Submissions view.

---

## 🚀 Key Features Implemented

### 1. Form Validation & Submission Processing

- **Field Verification:** Ensures Name, Email, and Message inputs are populated before executing storage functions.
- **Event Control:** Intercepts standard browser form events (`event.preventDefault()`) to process data seamlessly.

### 2. Browser LocalStorage Persistence

- **JSON Serialization:** Converts contact form inputs into JavaScript objects and stores them inside a serialized array key (`contactSubmissions`).
- **Session Persistence:** Retains form submission history across page reloads and browser sessions.

### 3. Dynamic Rendering Page (`submissions.html`)

- **DOM Injection:** Reads array data from `localStorage` and dynamically generates individual submission card components using `Array.prototype.map()`.
- **Empty State View:** Renders an interactive placeholder UI when no submission records exist.
- **Storage Reset:** Features a "Clear All" action button to empty local storage records upon user confirmation.

---

## ⚙️ How to Test

1. Open `contact.html` in your browser.
2. Fill out the **Name**, **Email**, and **Message** fields, then click **Send Message**.
3. You will be alerted of the successful save and automatically redirected to `submissions.html`.
4. Observe your submitted entries dynamically rendered on the page!
