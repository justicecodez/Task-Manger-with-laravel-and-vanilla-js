# Task Manager CRUD

A **Task Management web application** built with **Laravel 12**, **RESTful API**, **Vanilla JavaScript**, and **TailwindCSS**. This app allows admins to create tasks and users to manage task lists, with full CRUD (Create, Read, Update, Delete) functionality.

---

## Features

* Users can select a role during registration: **Admin** or **User**.
* **Admin** users can fully manage **Tasks** (CRUD: Create, Read, Update, Delete).
* Each Task includes:

  * `title`
  * `description`
  * `created_at`
  * `updated_at`
* **Users** can view all tasks created by Admins but **cannot edit or delete tasks**.
* **Users** can create, read, update, and delete **Task Lists** under any given task.
* Users can only see **Task Lists they created**; lists created by other users are not visible to them.

---

## Installation & Setup

Follow these steps to set up the Task Manager CRUD app locally:

1. **Clone the Repository**

   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Start MySQL Server**
   Make sure your MySQL server is running.

3. **Configure Environment Variables**

   * Open the `.env` file in the backend folder.
   * Update the following variables to match your MySQL setup:

     ```env
     DB_HOST=127.0.0.1      # Replace with your MySQL host
     DB_PORT=3306           # Replace with your MySQL port
     DB_DATABASE=your_db    # Your database name
     DB_USERNAME=root       # Your database username
     DB_PASSWORD=""         # Your database password
     ```
   * Set your frontend host in the `.env` file for **SPA** and **SANCTUM\_STATEFUL\_DOMAINS**:

     ```env
     SPA=127.0.0.1:8080       # Your frontend host
     SANCTUM_STATEFUL_DOMAINS=127.0.0.1:8080
     ```

4. **Install Frontend Live Server**

   ```bash
   npm install -g live-server
   ```

   * Navigate to the frontend directory:

     ```bash
     cd frontend
     ```
   * Start the live server:

     ```bash
     live-server
     ```
   * Copy the host URL (e.g., `127.0.0.1:8080`) and update it in the `.env` file as mentioned above.

5. **Run Backend Migrations and Seeders**

   ```bash
   cd ../backend
   php artisan migrate:fresh --seed
   ```

6. **Start Laravel Server**

   ```bash
   php artisan serve
   ```

   Your backend server will start, and the app is now fully running.

---

## Usage / How to Run the App

Once the app is running, you can interact with it via the frontend and backend as follows:

### User Roles

* **Admin**

  * Can create, read, update, and delete **Tasks**.
  * Each task must have a `title` and `description`.

* **User**

  * Can view all **Tasks** created by Admins.
  * Cannot edit or delete tasks.
  * Can create, read, update, and delete **Task Lists** under any given task.
  * Can only see **Task Lists they created**; cannot see lists created by other users.

### Frontend

1. Open the frontend URL from **live-server** (e.g., `http://127.0.0.1:8080`).
2. Register a new user and select a role (**Admin** or **User**).
3. Depending on your role:

   * **Admin:** Can access the task management section to create tasks.
   * **User:** Can view tasks and manage task lists under them.

### Backend API

* All CRUD operations are handled via **Laravel API endpoints**.
* Admin and User actions are protected based on their role using Laravel policies/middleware.
* Example endpoints:

  * `POST /api/tasks` → Admin creates a task
  * `GET /api/tasks` → Users can view all tasks
  * `POST /api/tasklists` → Users create a task list
  * `GET /api/tasklists` → Users view only their own task lists

---

## Dependencies / Requirements

### Backend

* **PHP 8.1+**
* **Composer**
* **Laravel 12**
* **MySQL 8+**

### Frontend

* **Node.js 18+**
* **npm**
* **Live Server** (`npm install -g live-server`)
* **TailwindCSS**

### Other Requirements

* A modern web browser (Chrome, Firefox, Edge, etc.)
* Internet connection for installing dependencies

> **Note:** Make sure your backend and frontend hosts are correctly set in the `.env` file for **SPA** and **SANCTUM\_STATEFUL\_DOMAINS** to ensure proper communication between frontend and Laravel Sanctum authentication.

---

## Database Seeding / Sample Data

The app comes with seeders to populate the database with initial users, tasks, and task lists for testing and development purposes.

### Seeding Steps

1. Make sure your MySQL server is running.
2. Navigate to the backend folder:

   ```bash
   cd backend
   ```
3. Run the migrations and seed the database:

   ```bash
   php artisan migrate:fresh --seed
   ```

### Seeded Data

* **Users**

  * 1 Admin user (`Admin User`)
  * 1 Regular user (`Regular User`)

* **Tasks**

  * Created by the Admin
  * Each task includes: `title`, `description`, `created_at`, `updated_at`

* **Task Lists**

  * Created by the Regular user under the seeded tasks
  * Each task list includes: `title`, `description`, `status`, `priority`, `due_date`
  * Users can only see task lists they created

> After seeding, the app is ready for testing both Admin and User roles with pre-populated tasks and lists.
