const subjects = ["HTML", "CSS", "JavaScript", "React"];

export default function RenderingLists() {
  return (
    <ul className="simple-list">
      {subjects.map((subject) => (
        <li key={subject}>{subject}</li>
      ))}
    </ul>
  );
}
