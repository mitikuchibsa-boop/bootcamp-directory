export default function Header({ totalCount }) {
  return (
    <header className="header">
      <h1>React Bootcamp Directory</h1>
      <p>Showing {totalCount} students</p>
    </header>
  );
}
