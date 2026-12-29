
import StudentCard from './components/StudentCard'
import './App.css'

function App() {
  const students = [
    { id: 101, name: 'Aarav Sharma', department: 'Computer Science' },
    { id: 102, name: 'Priya Nair', department: 'Electronics' },
    { id: 103, name: 'Rahul Verma', department: 'Mechanical' },
    { id: 104, name: 'Sneha Reddy', department: 'Information Tech' },
    { id: 105, name: 'Karthik Iyer', department: 'Civil' }
  ]

  return (
    <div className="app">
      <h1>Student List ({students.length})</h1>
      <p>Each card is a StudentCard rendered using map() and a unique key.</p>

      <div className="student-container">
        {students.length > 0 ? (
          students.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              department={student.department}
            />
          ))
        ) : (
          <p className="empty-message">No students found</p>
        )}
      </div>
    </div>
  )
}

export default App
