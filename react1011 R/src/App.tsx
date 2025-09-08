import { useState } from 'react';
import './App.css';

type Subject = {
  name: string;
  grade: string;
};

const gradePoints: Record<string, number | null> = {
  A: 4.0,
  'B+': 3.5,
  B: 3.0,
  'C+': 2.5,
  C: 2.0,
  'D+': 1.5,
  D: 1.0,
  F: 0.0,
  W: null, // W ไม่นับเกรด
};

function App() {
  const [subjectName, setSubjectName] = useState('');
  const [grade, setGrade] = useState('A');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gpa, setGpa] = useState<string | null>(null);

  const addSubject = () => {
    if (!subjectName) return;
    setSubjects([...subjects, { name: subjectName, grade }]);
    setSubjectName('');
    setGrade('A');
  };

  const deleteSubject = (index: number) => {
    const updated = [...subjects];
    updated.splice(index, 1);
    setSubjects(updated);
  };

  const calculateGPA = () => {
    const validSubjects = subjects.filter(s => gradePoints[s.grade] !== null);
    const totalPoints = validSubjects.reduce((sum, s) => {
      return sum + (gradePoints[s.grade] ?? 0);
    }, 0);

    const gpaValue =
      validSubjects.length > 0 ? totalPoints / validSubjects.length : 0;
    setGpa(gpaValue.toFixed(2));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>📘 รายวิชาและเกรด</h2>

      <input
        type="text"
        placeholder="ชื่อวิชา"
        value={subjectName}
        onChange={(e) => setSubjectName(e.target.value)}
      />

      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        {Object.keys(gradePoints).map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <button onClick={addSubject}>เพิ่มวิชา</button>

      <ul>
        {subjects.map((s, index) => (
          <li
            key={index}
            style={{ color: s.grade === 'F' ? 'red' : 'black', marginTop: '5px' }}
          >
            วิชา: {s.name} | เกรด: {s.grade}
            <button style={{ marginLeft: '10px' }} onClick={() => deleteSubject(index)}>ลบ</button>
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA} style={{ marginTop: '15px' }}>
        คำนวณ GPA
      </button>

      {gpa !== null && (
        <p style={{ marginTop: '10px', fontWeight: 'bold' }}>🎓 GPA: {gpa}</p>
      )}
    </div>
  );
}

export default App;
