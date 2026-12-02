import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1>
        {course.code} - {course.name}
      </h1>

      <div className="card">
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>
          Seats: {course.enrolled} / {MAX_SEATS}
        </p>
        <p>
          Seat status:{" "}
          {course.enrolled >= MAX_SEATS ? (
            <span className="full">FULL</span>
          ) : (
            `${MAX_SEATS - course.enrolled} seats left`
          )}
        </p>
        {missing ? (
          <p className="no">Not eligible: missing {missing}</p>
        ) : (
          <p className="ok">Eligible</p>
        )}
      </div>

      <Link href="/registration/courses">Back to courses</Link>
    </div>
  );
}