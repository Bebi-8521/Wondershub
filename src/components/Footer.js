export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>© {new Date().getFullYear()} WondersHub</div>
          <div className="socials">
            <a href="#" aria-label="twitter">Twitter</a>
            <a href="#" aria-label="github">GitHub</a>
            <a href="#" aria-label="linkedin">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
