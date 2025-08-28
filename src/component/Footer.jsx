import "./Footer.css"

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>Copyright &copy; {year} Codemande Tech</p>
    </footer>
  )
}

export default Footer;