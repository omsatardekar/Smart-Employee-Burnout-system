# Smart Employee Burnout Detection and Prevention System

The **Smart Employee Burnout Detection and Prevention System** is a professional full-stack web application designed to help organizations monitor, analyze, and proactively manage employee burnout. By leverageing data-driven insights from work logs, performance metrics, and direct feedback, the system provides a comprehensive toolset for managers and HR professionals to ensure a healthy and productive work environment.

---

## 🚀 Key Features

- **Real-time Burnout Detection:** Sophisticated algorithms to identify employees at risk of burnout based on workload and feedback.
- **Role-Based Dashboards:** Tailored interfaces for Employees, Managers, and HR personnel.
- **Actionable Analytics:** Interactive charts and reports visualizing burnout trends and performance metrics.
- **Smart Alerts:** Instant notifications for managers when an employee's risk score exceeds safe thresholds.
- **Feedback & Feedback Management:** Seamless submission and tracking of employee well-being feedback.
- **Workload Optimization:** Data-driven tools to assist in task redistribution and stress reduction.

---

## 👥 Roles and Responsibilities

### 1. **Employee**
*   **Work Logging:** Log daily tasks and hours worked to track productivity and workload.
*   **Feedback Submission:** Provide regular feedback on job satisfaction and stress levels.
*   **Personal Insights:** Monitor personal burnout risk and performance trends to manage well-being.

### 2. **Manager**
*   **Team Oversight:** View real-time burnout and performance metrics for all team members.
*   **Risk Alerts:** Proactively identify and respond to burnout risks within the team.
*   **Resource Management:** Adjust workloads and tasks to prevent burnout and ensure team health.

### 3. **HR (Human Resources)**
*   **Company-wide Analytics:** Monitor burnout trends across all departments and teams.
*   **Strategic Planning:** Use data to design and implement organizational well-being policies.
*   **User Management:** Maintain and manage user accounts and roles within the system.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, Vite |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose) |
| **UI Components** | Heroicons, Lucide React, Chart.js, Recharts |
| **Security** | JWT (JSON Web Tokens), BCrypt.js |

---

## ⚙️ Installation and Setup

### 1. Prerequisites
- Node.js (v16.x or higher)
- MongoDB instance (Local or Atlas)

### 2. Clone the Repository
```bash
git clone https://github.com/omsatardekar/Smart-Employee-Burnout-system.git
cd Smart-Employee-Burnout-system
```

### 3. Backend Configuration
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` root and add your configuration:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 4. Frontend Configuration
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend/` root:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the application:
   ```bash
   npm run dev
   ```

---

## 📬 Contact Information

For any queries, suggestions, or feedback, please contact:

**Omkar Satardekar**
📧 **Email:** [omkarsatardekar4002@gmail.com](mailto:omkarsatardekar4002@gmail.com)
🔗 **Github:** [omsatardekar](https://github.com/omsatardekar)

---
*Created with ❤️ for a healthier workforce.*
