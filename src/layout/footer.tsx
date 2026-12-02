export default function Footer() {
  return (
    <footer className="shell footer">
      <p>© {new Date().getFullYear()} Abdul Basit Khan</p>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
