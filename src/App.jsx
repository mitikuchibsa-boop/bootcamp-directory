import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

const INITIAL_STUDENTS = [
  {
    id: "RB-101",
    name: "Abdi ebba",
    email: "abdi.ebba@gmail.com",
    course: "Frontend React",
  },
  {
    id: "RB-102",
    name: "Hanna Bekele",
    email: "hanna.bekele@outlook.com",
    course: "Full-Stack Web",
  },
  {
    id: "RB-103",
    name: "Dame Gadaa",
    email: "dawitblow@astu.edu.et",
    course: "UI Engineering",
  },
  {
    id: "RB-104",
    name: "Meron Alemu",
    email: "meron-alemu132@gmail.com",
    course: "Frontend React",
  },
  {
    id: "RB-105",
    name: "Yonas Tadesse",
    email: "yonas.tadesse@gmail.com",
    course: "Backend & APIs",
  },
  {
    id: "RB-106",
    name: "Sara Kebede",
    email: "sara.kebede@astu.edu.et",
    course: "Full-Stack Web",
  },
];

export default function App() {
  const [students] = useState(INITIAL_STUDENTS);
  const [searchTerm, setSearchTerm] = useState("");

  const query = searchTerm.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
  );

  return (
    <main className="container">
      <Header totalCount={filteredStudents.length} />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <StudentList students={filteredStudents} />
    </main>
  );
}
