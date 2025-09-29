import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [entries, setEntries] = useState([])

  return (
    <>
      <form
        onSubmit={e => {
          e.preventDefault();
          const form = e.target;
          const newEntry = {
            name: form.name.value,
            email: form.email.value,
            course: form.course.value,
          };
          setEntries(prev => [...prev, newEntry]);
          form.reset();
        }}
      >
        <div >
          <label>
            Name:
            <input type="text" name="name" required />
          </label>
        </div>
        <div>
          <label>
            Email:
            <input type="email" name="email" required />
          </label>
        </div>
        <div>
          <label>
            Course:
            <input type="text" name="course" required />
          </label>
        </div>
        <button type="submit">Submit</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, idx) => (
            <tr key={idx}>
              <td>{entry.name}</td>
              <td>{entry.email}</td>
              <td>{entry.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App
