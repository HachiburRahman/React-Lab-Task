// App.jsx
import StudentCard from "./Components/StudentCard/StudentCard";
import DashboardHeader from "./components/DashboardHeader/DashboardHeader";
import StatBadge from "./components/StatBadge/StatBadge";
import "./styles.css";

function App() {
  const students = [
    {
      name: "Hachibur Rahman",
      id: "22-46426-1",
      avatar: "https://i.pravatar.cc/150?img=1",
      gpa: 3.8,
      major: "CSE",
      courses: [
        { name: "React", color: "#61dafb" },
        { name: "Node", color: "#68a063" },
      ],
    },
    {
      name: "John Doe",
      id: "22-11111-1",
      avatar: "https://i.pravatar.cc/150?img=2",
      gpa: 3.5,
      major: "Software Engineering",
      courses: [
        { name: "Java", color: "#f89820" },
        { name: "DBMS", color: "#8e44ad" },
      ],
    },
    {
      name: "Jane Smith",
      id: "22-22222-1",
      avatar: "https://i.pravatar.cc/150?img=3",
      gpa: 3.9,
      major: "AI",
      courses: [
        { name: "ML", color: "#e74c3c" },
        { name: "Python", color: "#306998" },
      ],
    },
    {
      name: "Alex Ray",
      id: "22-33333-1",
      avatar: "https://i.pravatar.cc/150?img=4",
      gpa: 3.7,
      major: "Cyber Security",
      courses: [
        { name: "Security", color: "#2c3e50" },
        { name: "Networks", color: "#27ae60" },
      ],
    },
  ];

  return (
    <div>
      <DashboardHeader />

      <div className="dashboard-stats">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Avg GPA" value="3.7" />
      </div>

      <div className="grid">
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
}

export default App;