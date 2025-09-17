import './Navbar.css';
const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="navbar-wrapper container">
        <img className='logo' src="/assets/images/logo.svg" alt="Logo" />
        <ul className="nav-links">
          <li><a href="#">About OBTA</a></li>
          <li><a href="#">Pricing Plans</a></li>
          <li><a href="#">Our Services</a></li>
          <li><a href="#">Industries We Serve</a></li>
          <li><a href="#">Blog & Insights</a></li>
          <li><a href="#">FAQ</a></li>
        </ul>
        <div className="nav-btns">
          <button className="btn contact-btn">Contact Us <div className="arrow"><img src="/assets/images/arrow.svg" alt="Arrow" /></div></button>
          <button className='btn hover-btn '><span>Book a Demo</span></button>
        </div>
      </div>
    </div>
  )
}
export default Navbar
