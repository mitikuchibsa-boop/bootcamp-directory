export default function StudentCard({ student }) {
  const initials = student.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className="card">
      <div className="avatar" aria-hidden="true">
        {initials}
      </div>
      <h2>{student.name}</h2>
      <p className="course">{student.course}</p>
      <p className="meta">ID: {student.id}</p>
      <p className="meta">{student.email}</p>
    </article>
  );
}
