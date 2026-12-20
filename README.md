# TaskFlow – Task Management Application

A modern, responsive, minimalist task management web application built with **React.js** (JavaScript) and **Tailwind CSS**. Designed with the clean aesthetic of Linear, Notion, and Todoist, TaskFlow delivers full CRUD task management, real-time statistics, dynamic search, multi-criteria filtering, sorting, and automatic Local Storage persistence—without requiring a backend.

---

## Project Overview

TaskFlow helps individuals and teams organize daily work, prioritize high-impact deliverables, and track completion progress in a distraction-free workspace. All task data is stored locally in the browser's `localStorage`, providing instant, zero-latency interactions that persist reliably across page reloads and browser sessions.

---

## Key Features

- **Full Task CRUD Operations**: Create, read, edit, delete, and toggle completion status on tasks seamlessly.
- **Live Statistics Dashboard**: Four real-time summary cards (**Total Tasks**, **Completed Tasks**, **Pending Tasks**, and **High Priority Tasks**) plus a sidebar completion progress bar that update automatically on every change.
- **Dynamic Search**: Instant filtering across both task titles and descriptions.
- **Multi-Criteria Filtering**: Filter tasks by **All Tasks**, **Pending**, **Completed**, **High Priority**, **Medium Priority**, and **Low Priority**, synchronized with sidebar navigation.
- **Flexible Sorting**: Sort tasks by **Newest First**, **Oldest First**, **Due Date**, or **Priority**.
- **Automatic Local Storage Persistence**: Tasks are saved automatically after every operation and validated safely on load to handle empty or corrupted storage gracefully.
- **Accessible Native Dialogs & Validation**: Native `<dialog>` modals for creating/editing tasks and confirming deletions, complete with keyboard support (`Esc`, focus management), backdrop click dismissal, and accessible form validation.
- **Toast Notifications**: Clear, non-intrusive feedback for task creation, updates, completion toggles, and deletions.
- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile screens with a collapsible mobile navigation drawer.

---

## Technology Stack

- **React.js** (JavaScript — `.js` and `.jsx`, no TypeScript)
- **Tailwind CSS** (v4 via `@tailwindcss/vite`)
- **React Hooks** (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useId`)
- **Lucide React** (clean, consistent iconography)
- **Browser Local Storage** (client-side data persistence)
- **Vite** (fast development server and production bundler)
- **HTML5 & CSS3**

---

## Project Folder Structure

```text
taskflow/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── ConfirmDialog.jsx   # Accessible deletion confirmation dialog
    │   ├── FilterBar.jsx       # Status/priority filter pills & sort selector
    │   ├── Header.jsx          # Greeting, current date, Add Task CTA & avatar
    │   ├── SearchBar.jsx       # Live search input with clear button
    │   ├── Sidebar.jsx         # Brand logo, navigation links & progress bar
    │   ├── StatCard.jsx        # Reusable KPI statistic card
    │   ├── TaskCard.jsx        # Individual task item with metadata & actions
    │   ├── TaskList.jsx        # Task list container & empty states
    │   ├── TaskModal.jsx       # Reusable Create / Edit task modal with validation
    │   └── Toast.jsx           # Toast notification stack
    ├── hooks/
    │   └── useTasks.js         # Task state, CRUD handlers, stats & filter/sort logic
    ├── utils/
    │   └── taskStorage.js      # Local Storage read/write, validation & date helpers
    ├── App.jsx                 # Main application layout & state orchestration
    ├── main.jsx                # React DOM entry point
    └── index.css               # Tailwind CSS import & dialog/toast styles
```

---

## Installation Instructions

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### Install Dependencies

1. Clone or download the repository:

```bash
git clone <your-repository-url>
cd taskflow
```

2. Install all project dependencies:

```bash
npm install
```

---

## How to Run Locally

Start the local development server:

```bash
npm start
```

The application will start on `http://localhost:3000`. Open that URL in your browser to use TaskFlow.

### Additional Scripts

- `npm run build` — Creates an optimized production build in the `dist/` folder.
- `npm run preview` — Previews the production build locally.

---

## Screenshots

> Replace the placeholders below with actual screenshots of the running application.

### Desktop Dashboard
![TaskFlow Desktop Dashboard](./screenshots/dashboard-desktop.png)

### Create / Edit Task Modal
![TaskFlow Create Task Modal](./screenshots/task-modal.png)

### Mobile Responsive View
![TaskFlow Mobile View](./screenshots/dashboard-mobile.png)

---

## Application Functionality

### Task Data Schema

Each task stored in Local Storage follows a consistent structure:

```json
{
  "id": "unique-id",
  "title": "Complete React Assignment",
  "description": "Build a professional task manager",
  "priority": "High",
  "dueDate": "2026-12-25",
  "completed": false,
  "createdAt": "2026-12-20T18:00:00.000Z"
}
```

### Core Workflows

1. **Creating a Task**: Click **Add New Task** in the header (or the empty state CTA), enter a required title, optional description, priority (`Low`, `Medium`, `High`), and optional due date, then click **Create Task**.
2. **Editing a Task**: Click the edit (pencil) icon on any task card to open the pre-filled modal, update fields, and save.
3. **Completing / Reopening a Task**: Click the checkbox or the **Mark Complete / Mark Pending** action on any task card. Completed tasks display a completed badge and strikethrough title.
4. **Deleting a Task**: Click the delete (trash) icon on a task card and confirm inside the deletion dialog.
5. **Searching, Filtering & Sorting**: Combine real-time search with any status/priority filter and any sort order—all three work together dynamically.

---

## Future Improvements

- Drag-and-drop task reordering and Kanban board view.
- Custom tags/categories and multi-tag filtering.
- Task subtasks and checklists.
- Import/export tasks as JSON or CSV.
- Keyboard shortcuts (e.g., `N` to create a new task, `/` to focus search).
- Optional dark mode toggle.
