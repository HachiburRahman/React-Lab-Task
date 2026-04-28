// components/DashboardHeader.jsx
const DashboardHeader = () => {
  return (
    <header className="header">
      <h1>Student Dashboard</h1>
      <p>Track student performance and courses</p>

      <nav>
        <a href="#">Home</a>
        <a href="#">Students</a>
        <a href="#">Courses</a>
      </nav>
    </header>
  );
};

export default DashboardHeader;