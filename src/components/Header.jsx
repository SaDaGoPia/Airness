import './Header.css'
import jordanLogo from '../../assets/img/0139937c2f641ab61fd020844ccfd459.png'

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <img src={jordanLogo} alt="Jordan" />
      </div>
      
      <nav className="header-nav">
        <a href="#" className="nav-link">Men</a>
        <a href="#" className="nav-link">Women</a>
        <a href="#" className="nav-link">Kids</a>
        <a href="#" className="nav-link">Sports</a>
        <a href="#" className="nav-link">Street</a>
      </nav>

      <div className="header-actions">
        <div className="search-container">
          <svg className="search-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M13.962 16.296a6.716 6.716 0 01-3.462.954 6.728 6.728 0 01-4.773-1.977A6.728 6.728 0 013.75 10.5c0-1.864.755-3.551 1.977-4.773A6.728 6.728 0 0110.5 3.75c1.864 0 3.551.755 4.773 1.977A6.728 6.728 0 0117.25 10.5a6.726 6.726 0 01-.921 3.407c-.517.882-.434 1.988.289 2.711l3.853 3.853-1.414 1.414-3.853-3.853a2.488 2.488 0 01-.242-3.336z" fill="currentColor"/>
          </svg>
          <input type="text" placeholder="Search" className="search-input" />
        </div>
        
        <button className="icon-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {/* Heart Icon */}
            <path d="M16.794 3.75c1.324 0 2.568.516 3.504 1.451a4.96 4.96 0 010 7.008L12 20.508l-8.299-8.299a4.96 4.96 0 010-7.007A4.923 4.923 0 017.205 3.75c1.324 0 2.568.516 3.504 1.451l.76.76.531.531.53-.531.76-.76a4.926 4.926 0 013.504-1.451" fill="currentColor"/>
          </svg>
        </button>

        <button className="icon-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {/* Bag Icon */}
            <path d="M16 7a1 1 0 011 1v11a2 2 0 01-2 2H9a2 2 0 01-2-2V8a1 1 0 112 0v11h6V8a1 1 0 011-1z" fill="currentColor"/>
            <path d="M12 3a3 3 0 00-3 3H7a5 5 0 1110 0h-2a3 3 0 00-3-3z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </header>
  )
}

export default Header
