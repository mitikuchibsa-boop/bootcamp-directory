import StudentCard from "./StudentCard";

export default function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty">No matching students found.</p>;
  }

  return (
    <section className="grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </section>
  );
}
