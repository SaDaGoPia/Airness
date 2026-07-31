import './Footer.css'

const columns = [
  {
    title: 'Resources',
    links: ['Find a Store', 'Nike Journal', 'Membership'],
  },
  {
    title: 'Help',
    links: ['Get Help', 'Order Status', 'Shipping', 'Returns'],
  },
  {
    title: 'Company',
    links: ['About Nike', 'News', 'Careers', 'Investors'],
  },
  {
    title: 'Jordan',
    links: ['Men', 'Women', 'Kids', 'New Arrivals'],
  },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        {columns.map((col) => (
          <div className="footer-column" key={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Airness. A personal portfolio project — not affiliated with Nike, Inc.</p>
      </div>
    </footer>
  )
}

export default Footer
