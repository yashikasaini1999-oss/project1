# 📚 GradeBook — Student Grade Management System

A simple and beautiful web application for teachers to manage student grades. You can add students, enter their marks in different subjects, and the system will automatically calculate their percentage and grade.

---

## 📋 Table of Contents

- [What You Need Before Starting](#what-you-need-before-starting)
- [Step 1 — Install Node.js](#step-1--install-nodejs)
- [Step 2 — Verify Installation](#step-2--verify-installation)
- [Step 3 — Download / Get the Project](#step-3--download--get-the-project)
- [Step 4 — Install Project Dependencies](#step-4--install-project-dependencies)
- [Step 5 — Run the Application](#step-5--run-the-application)
- [How to Use the App](#how-to-use-the-app)
- [Troubleshooting](#troubleshooting)

---

## What You Need Before Starting

- A computer (Windows, Mac, or Linux)
- An internet connection (for the initial setup only)
- That's it! 🎉

---

## Step 1 — Install Node.js

Node.js is the software that runs this application. You need to install it first.

### 🪟 On Windows

1. Open your web browser and go to: **https://nodejs.org**
2. You will see two big green buttons. Click the one that says **"LTS"** (this is the recommended version).
3. A file will download (it will be named something like `node-v22.x.x-x64.msi`).
4. **Double-click** the downloaded file to open the installer.
5. Click **"Next"** on each screen and keep all the default options selected.
6. Click **"Install"** when prompted.
7. Wait for the installation to finish, then click **"Finish"**.

### 🍎 On Mac

1. Open your web browser and go to: **https://nodejs.org**
2. You will see two big green buttons. Click the one that says **"LTS"** (this is the recommended version).
3. A `.pkg` file will download.
4. **Double-click** the downloaded file to open the installer.
5. Follow the on-screen instructions — click **"Continue"** and then **"Install"**.
6. Enter your Mac password if asked.
7. Click **"Close"** when done.

### 🐧 On Linux (Ubuntu/Debian)

Open the **Terminal** app and type these commands one by one, pressing **Enter** after each:

```bash
sudo apt update
sudo apt install nodejs npm -y
```

---

## Step 2 — Verify Installation

Let's make sure Node.js was installed correctly.

### How to Open a Terminal / Command Prompt

- **Windows**: Press `Windows key + R`, type `cmd`, and press Enter. Or search for **"Command Prompt"** in the Start Menu.
- **Mac**: Press `Command + Space`, type `Terminal`, and press Enter.
- **Linux**: Press `Ctrl + Alt + T`.

### Check the Installation

In your terminal, type the following commands one at a time and press **Enter** after each:

```bash
node --version
```

You should see something like `v22.18.0` (the number may be slightly different — that's okay!).

```bash
npm --version
```

You should see something like `10.x.x`.

> ⚠️ **If you see an error** like "command not found" or "'node' is not recognized", try closing and reopening your terminal. If it still doesn't work, try reinstalling Node.js from Step 1.

---

## Step 3 — Download / Get the Project

If someone shared this project folder with you (as a ZIP file or a folder):

1. **If it's a ZIP file**: Right-click on it and select **"Extract All"** (Windows) or double-click it (Mac) to unzip it.
2. Note where the folder is located on your computer (e.g., `Desktop`, `Downloads`, etc.)

### Navigate to the Project Folder

In your terminal, you need to go to the project folder. Use the `cd` command followed by the path to the folder.

**Example (if the folder is on your Desktop):**

```bash
# On Windows
cd Desktop\yashika-project

# On Mac / Linux
cd ~/Desktop/yashika-project
```

> 💡 **Tip**: You can also type `cd ` (with a space after it) and then **drag and drop** the project folder into the terminal window — it will automatically fill in the path!

---

## Step 4 — Install Project Dependencies

Now that you are inside the project folder in your terminal, run this command:

```bash
npm install
```

This will download all the necessary files the project needs to run. You'll see some text scrolling — **this is normal**. Wait until it finishes (it may take 1–2 minutes depending on your internet speed).

You should see something like this at the end:

```
added 360 packages in 22s
```

> ⚠️ You might see some "warnings" — these are normal and can be ignored. As long as you don't see a red **"ERR!"** message, everything is fine.

---

## Step 5 — Run the Application

Once the installation is complete, start the application by running:

```bash
npm run dev
```

You should see output like this:

```
▲ Next.js 16.2.4
- Local:    http://localhost:3000
✓ Ready in 147ms
```

### Open the App in Your Browser

1. Open your web browser (Chrome, Firefox, Edge, Safari — any will work).
2. In the address bar at the top, type: **http://localhost:3000**
3. Press **Enter**.
4. 🎉 **You should see the GradeBook application!**

### How to Stop the Application

When you're done using the app, go back to the terminal and press:

- **`Ctrl + C`** (on Windows / Linux)
- **`Control + C`** (on Mac)

This will stop the server. The website will stop working until you run `npm run dev` again.

---

## How to Use the App

### 👀 Viewing Students

When you open the app, you'll see a table with some sample students already added. The dashboard at the top shows:

- **Total Students** — How many students are in the system
- **Class Average** — The average percentage across all students
- **Top Performer** — The student with the highest percentage
- **Pass Rate** — How many students passed (40% or above)

### 🔍 Searching Students

Use the **search bar** above the table to find students by their name, roll number, or class.

### ➕ Adding a New Student

1. Click the **"+ Add Student"** button (purple button, top right).
2. Fill in the student's **Name**, **Roll Number**, and **Class**.
3. Enter the **marks obtained** for each subject (out of the total marks).
4. Click **"Add Subject"** if you need more subjects.
5. Click **"Add Student"** to save.

### ✏️ Editing a Student

1. Find the student in the table.
2. Click the **pencil icon** (✏️) in the Actions column on the right.
3. Update the information as needed.
4. Click **"Update Student"** to save your changes.

### 🗑️ Deleting a Student

1. Find the student in the table.
2. Click the **trash icon** (🗑️) in the Actions column on the right.
3. A confirmation will appear — click **"Delete"** to confirm.

### 📊 Viewing Student Details

Click anywhere on a **student's row** in the table to open a detailed view on the right side. This shows:

- Overall percentage and grade
- Subject-wise breakdown with progress bars
- Highest and lowest scoring subjects

### 📝 Grading System

| Percentage    | Grade |
|---------------|-------|
| 90% and above | A+    |
| 80% – 89%    | A     |
| 70% – 79%    | B+    |
| 60% – 69%    | B     |
| 50% – 59%    | C     |
| 40% – 49%    | D     |
| Below 40%    | F     |

---

## Troubleshooting

### "command not found" or "'node' is not recognized"

- Close your terminal completely and open a new one.
- Try reinstalling Node.js from [https://nodejs.org](https://nodejs.org).
- On Windows, make sure to check the box that says **"Add to PATH"** during installation.

### "npm install" shows errors

- Make sure you are inside the correct project folder (you should see files like `package.json` when you type `ls` on Mac/Linux or `dir` on Windows).
- Make sure you have an internet connection.
- Try running: `npm install --force`

### The website won't open at localhost:3000

- Make sure the terminal still shows the server running (you should see the `✓ Ready` message).
- Try a different browser.
- Make sure no other application is using port 3000. You can try: `npm run dev -- -p 3001` and then open **http://localhost:3001** instead.

### The page looks broken or shows errors

- Stop the server (`Ctrl + C`) and restart it (`npm run dev`).
- If that doesn't work, try deleting the `.next` folder and running again:
  ```bash
  # On Mac / Linux
  rm -rf .next
  npm run dev

  # On Windows
  rmdir /s /q .next
  npm run dev
  ```

---

## 📌 Quick Reference (Cheat Sheet)

| What You Want to Do        | Command              |
|---------------------------|----------------------|
| Install dependencies      | `npm install`        |
| Start the application     | `npm run dev`        |
| Stop the application      | `Ctrl + C`           |
| Open the app in browser   | Go to `http://localhost:3000` |

---

**Made with ❤️ using Next.js and Tailwind CSS**
