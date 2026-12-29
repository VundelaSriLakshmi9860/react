
import './StudentCard.css'

function StudentCard({ id, name, department }) {
  return (
    <div className="student-card">
      <div className="student-avatar">
        {name.charAt(0)}
      </div>

      <div className="student-details">
        <h3>{name}</h3>
        <span>{department}</span>
        <p>ID: {id}</p>
      </div>
    </div>
  )
}

export default StudentCard
