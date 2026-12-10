function StudentCard({ name, course }) {
  return (
    <div className="mini-card">
      <strong>{name}</strong>
      <p>Course: {course}</p>
    </div>
  );
}

export default function PassingProps() {
  return (
    <div className="example-row">
      <StudentCard name="Maya" course="React" />
      <StudentCard name="Aarav" course="JavaScript" />
    </div>
  );
}
