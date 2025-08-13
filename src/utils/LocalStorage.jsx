import React from "react";



const employees = [ 
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "filed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "filed": false,
        "title": "Prepare project report",
        "description": "Compile the quarterly sales data and prepare the final report.",
        "date": "2025-08-15",
        "category": "Reporting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": true,
        "title": "Team meeting",
        "description": "Discuss upcoming deadlines with the team.",
        "date": "2025-08-10",
        "category": "Meetings"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "filed": false,
        "title": "Client feedback review",
        "description": "Analyze feedback from client surveys.",
        "date": "2025-08-20",
        "category": "Analysis"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Ishaan",
    "email": "employee2@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 2,
      "filed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "filed": false,
        "title": "UI design update",
        "description": "Revamp the dashboard UI according to the new brand guidelines.",
        "date": "2025-08-17",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": false,
        "title": "Fix login bug",
        "description": "Resolve the authentication issue in the login API.",
        "date": "2025-08-05",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "filed": false,
        "title": "Integrate payment gateway",
        "description": "Add Razorpay integration to the checkout page.",
        "date": "2025-08-25",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": true,
        "title": "Code review",
        "description": "Review pull requests from frontend team.",
        "date": "2025-08-08",
        "category": "Code Review"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Vihaan",
    "email": "employee3@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "filed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "filed": false,
        "title": "Prepare marketing plan",
        "description": "Draft a marketing strategy for Q4.",
        "date": "2025-08-30",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": false,
        "title": "Ad campaign analysis",
        "description": "Evaluate the ROI of the last Facebook ad campaign.",
        "date": "2025-08-03",
        "category": "Marketing"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "filed": false,
        "title": "Social media calendar",
        "description": "Plan posts for next month across all platforms.",
        "date": "2025-08-18",
        "category": "Social Media"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Advait",
    "email": "employee4@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 2,
      "filed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "filed": false,
        "title": "Database optimization",
        "description": "Improve query performance for faster report generation.",
        "date": "2025-08-21",
        "category": "Database"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": false,
        "title": "Security audit",
        "description": "Check server logs for potential security issues.",
        "date": "2025-08-06",
        "category": "Security"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "filed": false,
        "title": "Backup configuration",
        "description": "Set up automatic backup system for the main database.",
        "date": "2025-08-28",
        "category": "Database"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": true,
        "title": "Server maintenance",
        "description": "Update OS and patches on production servers.",
        "date": "2025-08-09",
        "category": "Maintenance"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Arjun",
    "email": "employee5@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "filed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "filed": false,
        "title": "Employee onboarding",
        "description": "Guide new joiners through the onboarding process.",
        "date": "2025-08-16",
        "category": "HR"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "filed": false,
        "title": "Payroll processing",
        "description": "Process salaries for the current month.",
        "date": "2025-08-07",
        "category": "Finance"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "filed": false,
        "title": "Leave policy update",
        "description": "Revise company leave policies for next year.",
        "date": "2025-08-27",
        "category": "HR"
      }
    ]
  }
];
 


const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
]


//thik s set krna and get krna

export const setLocalStorage = () => {

    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {

    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    // console.log(JSON.parse(admin))
    return { employees, admin }

} 