import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome, {student.name}</h1>

      <div className="card">
        <h2>Student Info</h2>
        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>

      <div className="card">
        <h2>Registration Rules</h2>
        <ol>
          <li>No duplicate: you cannot take the same course twice.</li>
          <li>Prerequisite: every prerequisite must be completed.</li>
          <li>Seat limit: a course can have at most {MAX_SEATS} students.</li>
          <li>Credit limit: total credits cannot be more than {MAX_CREDITS}.</li>
        </ol>
        <Link className="btn" href="/registration/register">
          Start Registration
        </Link>
      </div>
    </div>
  );
}