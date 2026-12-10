export default function JavaScriptInJSX() {
  const studentName = "Alex";
  const completedLessons = 4;
  const totalLessons = 6;

  return (
    <div>
      <p>Student: {studentName}</p>
      <p>Lessons completed: {completedLessons} of {totalLessons}</p>
      <p>Remaining: {totalLessons - completedLessons}</p>
    </div>
  );
}
