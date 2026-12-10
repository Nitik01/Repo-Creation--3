function Page() {
  return (
    <div className="tree-node">
      <Header />
      <MainContent />
    </div>
  );
}

function Header() {
  return <div className="tree-node">Header</div>;
}

function MainContent() {
  return (
    <div className="tree-node">
      Main content
      <Profile />
    </div>
  );
}

function Profile() {
  return <div className="tree-node">Profile</div>;
}

export default function YourUIAsATree() {
  return (
    <div>
      <Page />
      <p className="hint">Page contains Header and MainContent; MainContent contains Profile.</p>
    </div>
  );
}
