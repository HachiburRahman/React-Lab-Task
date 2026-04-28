// components/StudentCard.jsx
import PropTypes from "prop-types";
import CourseTag from "../CourseTag/CourseTag";
import StatBadge from "../StatBadge/StatBadge";

const StudentCard = ({ name, id, avatar, gpa, major, courses }) => {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />
      <h2>{name}</h2>
      <p>ID: {id}</p>
      <p>Major: {major}</p>

      <div className="stats">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      <div className="courses">
        {courses.map((course, index) => (
          <CourseTag key={index} courseName={course.name} color={course.color} />
        ))}
      </div>
    </div>
  );
};

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.array.isRequired,
};

export default StudentCard;