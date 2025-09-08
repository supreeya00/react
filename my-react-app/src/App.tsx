import { useState } from "react";

type Grade = "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F" | "W";

const gradePoints: Record<Grade, number> = {
  A: 4,
  "B+": 3.5,
  B: 3,
  "C+": 2.5,
  C: 2,
  "D+": 1.5,
  D: 1,
  F: 0,
  W: 0,
};

function App() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState<Grade>("A");
  const [subjects, setSubjects] = useState<{ subject: string; grade: Grade }[]>(
    []
  );
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (subject.trim() === "") return;
    setSubjects([...subjects, { subject: subject.trim(), grade }]);
    setSubject("");
    setGrade("A");
    setGpa(null);
  };

  const removeSubject = (index: number) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects);
    setGpa(null);
  };

  const calculateGpa = () => {
    if (subjects.length === 0) {
      setGpa(null);
      return;
    }
    const totalPoints = subjects.reduce(
      (sum, item) => sum + gradePoints[item.grade],
      0
    );
    setGpa(totalPoints / subjects.length);
  };

  return (
    <div
      style={{
        height: "100vh",
        margin: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        fontFamily:
          "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 480,
          width: "90%",
          padding: 30,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 16,
          boxShadow:
            "0 8px 24px rgba(0, 0, 0, 0.15)",
          color: "#333",
        }}
      >
        <h2 style={{ fontWeight: "700", marginBottom: 20, color: "#4b0082" }}>
          📚 รายวิชาและเกรด
        </h2>

        <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
          <input
            type="text"
            placeholder="ชื่อวิชา"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: 10,
              border: "1.5px solid #ccc",
              fontSize: 16,
              transition: "border-color 0.3s",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#764ba2")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value as Grade)}
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              border: "1.5px solid #ccc",
              fontSize: 16,
              width: 100,
              transition: "border-color 0.3s",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#764ba2")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
          >
            {Object.keys(gradePoints).map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <button
            onClick={addSubject}
            style={{
              backgroundColor: "#764ba2",
              color: "white",
              border: "none",
              borderRadius: 10,
              padding: "10px 18px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 3px 8px rgba(118, 75, 162, 0.6)",
              transition: "background-color 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#5a357a")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#764ba2")
            }
          >
            เพิ่มวิชา
          </button>
        </div>

        <ul style={{ paddingLeft: 0, listStyle: "none" }}>
          {subjects.map((item, index) => (
            <li
              key={index}
              style={{
                backgroundColor: "#f5f4fa",
                borderRadius: 12,
                padding: "10px 15px",
                marginBottom: 10,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 16,
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              }}
            >
              <span>
                <strong>วิชา:</strong> {item.subject} | <strong>เกรด:</strong>{" "}
                {item.grade}
              </span>
              <button
                onClick={() => removeSubject(index)}
                style={{
                  border: "none",
                  backgroundColor: "#e74c3c",
                  color: "white",
                  borderRadius: 8,
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontWeight: "600",
                  boxShadow: "0 2px 6px rgba(231, 76, 60, 0.7)",
                  transition: "background-color 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#c0392b")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#e74c3c")
                }
              >
                ลบ
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={calculateGpa}
          style={{
            border: "3px solid #4b0082",
            backgroundColor: "white",
            padding: "12px 25px",
            borderRadius: 12,
            fontWeight: "700",
            cursor: "pointer",
            color: "#4b0082",
            boxShadow: "0 4px 10px rgba(75, 0, 130, 0.3)",
            transition: "background-color 0.3s, color 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#4b0082";
            e.currentTarget.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "white";
            e.currentTarget.style.color = "#4b0082";
          }}
        >
          คำนวณ <strong>GPA</strong>
        </button>

        {gpa !== null && (
          <p
            style={{
              fontWeight: "700",
              fontSize: 20,
              marginTop: 16,
              color: "#2c3e50",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            🎓 GPA: {gpa.toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
