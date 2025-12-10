# 📊 Sprint Capacity Calculator

**An Agile planning tool to prevent team burnout and overcommitment.**

### 🎮 The Problem
One of the biggest risks is "Crunch." It often happens because producers plan sprints based on ideal hours (e.g., "10 days = 80 hours") without accounting for meetings, holidays, or context switching.

### ✅ The Solution
This application calculates the **True Net Capacity** of a team. It allows a Producer to input the sprint duration, add team members dynamically, and deduct specific "Days Off" (vacations/holidays). It automatically applies an "Agile Tax" (Ceremony Hours) to ensure the final capacity number is realistic, not optimistic.

---

## 🚀 Key Features
* **Dynamic Roster:** Add or remove developers from the sprint plan instantly.
* **Granular Availability:** Adjust "Days Off" individually for each team member (e.g., for sick leave or holidays).
* **Real-Time Math:** The total capacity updates instantly as you type.
* **Visual Breakdown:** A clear table showing exactly how many hours each person contributes after deductions.

## 🛠️ Tech Stack
* **Frontend:** React.js 
* **Styling:** Tailwind CSS
* **State Management:** React `useState` (Complex Array Manipulation)

---

## 🧠 Production Logic (The Math)

This tool uses a **Focus Factor / Overhead Model** to calculate capacity:

1.  **Gross Hours:** `(Sprint Days - Individual Days Off) * 8 Hours`
2.  **Ceremony Deduction:** A percentage overhead (approx 15%) is deducted from Gross Hours to account for Agile ceremonies (Planning, Retro, Standups) and context switching.
3.  **Net Capacity:** The final hours available for actual development tasks (Jira tickets).
