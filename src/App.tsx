import React, { useEffect } from 'react'
import './home.css'

const App = () => {
  useEffect(() => {
    const menu = document.querySelector('.menu-icon') as HTMLElement | null
    const navbar = document.querySelector('.navbar') as HTMLElement | null
    if (menu && navbar) {
      menu.onclick = () => {
        menu.classList.toggle('move')
        navbar.classList.toggle('open-menu')
      }
    }
    const onScrollClose = () => {
      menu?.classList.remove('move')
      navbar?.classList.remove('open-menu')
    }
    window.addEventListener('scroll', onScrollClose)

    if (typeof ScrollReveal !== 'undefined') {
      const animate = ScrollReveal({ origin: 'top', distance: '60px', duration: 2500, delay: 400 })
      animate.reveal('.home-text', { origin: 'left' })
      animate.reveal('.home-img', { origin: 'bottom' })
      animate.reveal('.heading,.newsletter h2', { origin: 'top' })
      animate.reveal('header,.feature-box,.feature-menu-box,.item-box,.m-item-box,.t-box,.newsletter ', { interval: 100 })
    }

    return () => window.removeEventListener('scroll', onScrollClose)
  }, [])

  return (
    <>
      <header>
        <div className="nav container">
          <a href="#" className="logo">
            <img src={'/Images/logo.png'} alt="" />
          </a>
          <div className="navbar">
            <a href="#home" className="nav-link">Home</a>
            <a href="#feature-menu" className="nav-link">Featured Item</a>
            <a href="#menu-container" className="nav-link">Menu</a>
            <a href="#testimonial" className="nav-link">Testimonials</a>
            <a href="#newsletter" className="nav-link">Blog</a>
          </div>
          <div className="nav-icons">
            <a href="#"><i className='bx bx-user'></i></a>
            <a href="#" className="card">
              <i className='bx bx-shopping-bag'></i>
              <span>0</span>
            </a>
            <div className="menu-icon">
              <div className="line1"></div>
              <div className="line2"></div>
              <div className="line3"></div>
            </div>
          </div>
        </div>
      </header>

      <section className="home" id="home">
        <div className="home-container container">
          <div className="home-text">
            <h1>Testy Food <br /> Burgur</h1>
            <p>Spaical Deal only on TUESDAY every week</p>
            <h3>Buy 1 Fet One FREE!</h3>
            <a href="#" className="btn">Order Now</a>
          </div>
          <img src={'/Images/home.png'} alt="home-img" className="home-img" />
        </div>
        <img src={'/Images/home-mask.png'} alt="home-mask" className="home-mask" />
      </section>

      <div className="features container">
        <div className="feature-box">
          <img src={'/Images/feature-1.svg'} alt="" className="feature-img" />
          <div className="feature-text">
            <h3>Premium Meterial</h3>
            <p>Made from premium material</p>
          </div>
        </div>
        <div className="feature-box">
          <img src={'/Images/feature-2.svg'} alt="" className="feature-img" />
          <div className="feature-text">
            <h3>Fast Delivery</h3>
            <p>Recive goods in 45 service</p>
          </div>
        </div>
        <div className="feature-box">
          <img src={'/Images/feature-3.svg'} alt="" className="feature-img" />
          <div className="feature-text">
            <h3>Timely Delivery</h3>
            <p>Professional & Friendly</p>
          </div>
        </div>
        <div className="feature-box">
          <img src={'/Images/feature-4.svg'} alt="" className="feature-img" />
          <div className="feature-text">
            <h3>Secure Payments</h3>
            <p>Car Parking</p>
          </div>
        </div>
      </div>

      <section className="feature-menu container" id="feature-menu">
        <h2 className="heading">Pesto's Featured menu</h2>
        <div className="feature-menu-content">
          {['1','2','3','4','5','6'].map(n => (
            <div className="feature-menu-box" key={n}>
              <img src={`/Images/feature-menu-${n}.png`} alt="" />
              <h3>{['BBQ','Burgers','Chickens','Drinks','Fish','Pizzas'][parseInt(n)-1]}</h3>
              <p>({['4','8','4','4','4','4'][parseInt(n)-1]} items)</p>
            </div>
          ))}
        </div>
      </section>

      <section className="itens" id="items">
        <h2 className="heading container">Our Featured Items</h2>
        <div className="item-content container">
          {['1','2','3','4','5','6','7','8'].map(n => (
            <div className="item-box" key={n}>
              <span className="sal">Sale</span>
              <img src={`/Images/item-${n}.png`} alt="" />
              <h2>{['Spicy Burger','Mutton BBQ','Cheez Burger','Chicken with Bacon','Tint Quies FIes','Mixes Pizza','Meta Burger','Chicken Tiny'][parseInt(n)-1]}</h2>
              <div className="price">
                <h3>From $220.000</h3>
                <p>$300.00</p>
              </div>
              <a href="#" className="item-btn">View Product</a>
            </div>
          ))}
        </div>
      </section>

      <section className="menu-container" id="menu-container">
        <h2 className="heading container">Pesto's Featured Menu Board</h2>
        <img src={'/Images/menu-mask.png'} alt="" className="menu-mask" />
        <div className="menu-content container">
          <div className="menu-box">
            <h2>Burgers</h2>
            <div className="burgers-content">
              {['1','2','3','4'].map(n => (
                <div className="m-item-box" key={n}>
                  <img src={`/Images/burger-${n}.png`} alt="" />
                  <div className="m-item-right">
                    <div className="m-item-des">
                      <h3>{['Meta Burger','Spicy Meta Burger','Spicy Burger','Checken Burger'][parseInt(n)-1]}</h3>
                      <p>Size: Medium Small Large Spices: Regular Spicy Medium</p>
                    </div>
                    <div className="m-item-price">
                      <h3>From $200.00</h3>
                      <p>$300.00</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="menu-box">
            <h2>BBQ</h2>
            <div className="bbq-content">
              {['1','2','3','4'].map(n => (
                <div className="m-item-box" key={n}>
                  <img src={`/Images/bbq-${n}.png`} alt="" />
                  <div className="m-item-right">
                    <div className="m-item-des">
                      <h3>{['Mutton BBQ','Chicken BBQ','BBQ','Kachi BBQ'][parseInt(n)-1]}</h3>
                      <p>Size: Medium Small Large Spices: Regular Spicy Medium</p>
                    </div>
                    <div className="m-item-price">
                      <h3>From $200.00</h3>
                      <p>$300.00</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial" id="testimonial">
        <h2 className="heading container">Testimonial</h2>
        <div className="testimonial-content container">
          {[1,2,3,4].map((n) => (
            <div className="t-box" key={n}>
              <div className="stars">
                <i className='bx bxs-star'></i>
                <i className='bx bxs-star'></i>
                <i className='bx bxs-star'></i>
                <i className='bx bxs-star'></i>
                <i className='bx bxs-star'></i>
              </div>
              <p>{[
                '"Truly one of the amazing burger chains we have eaten at! Customer service is also good. Beautiful presentation, amazing taste, and good staff, awesome. Their mac mince cheesburger with olive sauce is very tasty."',
                '"They make my favorate burgers. I can\'t find a better one. I pretty much love BIG KING XXL, the best in the world! Healthy choices and consciousness of the environment. Everything was delicious."',
                '"Truly one of the amazing burger chains we have eaten at! Customer service is also good. Beautiful presentation, amazing taste, and good staff, awesome. Their mac mince cheesburger with olive sauce is very tasty."',
                '"They make my favorate burgers. I can\'t find a better one. I pretty much love BIG KING XXL, the best in the world! Healthy choices and consciousness of the environment. Everything was delicious."'
              ][n-1]}</p>
              <div className="profile">
                <img src={`/Images/profile-${n}.png`} alt="" />
                <div className="profile-data">
                  <h3>{['Alfredo bator','Ajay Vishwakarma','Harsh Sahu','Aditya Katiyar'][n-1]}</h3>
                  <span>{['Hair Stylist','Web Developer','Data Anylist','Web Designer'][n-1]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter  container" id="newsletter">
        <h2>Subscribe and Get 10% Discount</h2>
        <p>Be the first to get the latest news, promotions and much more.</p>
        <form action="">
          <input type="email" className="email" placeholder="Email" />
          <input type="submit" value="Subscribe" className="s-btn" />
        </form>
      </section>

      <div className="footer">
        <div className="footer-content comtainer">
          <div className="footer-box">
            <a href="#" className="footer-logo">
              <img src={'/Images/logo.png'} alt="" />
            </a>
            <p>925 Bald Hill st, Asheville, NC 28803</p>
            <div className="social">
              <a href="#"><i className='bx bxl-instagram'></i></a>
              <a href="#"><i className='bx bxl-linkedin'></i></a>
              <a href="#"><i className='bx bxl-twitter'></i></a>
              <a href="#"><i className='bx bxl-pinterest-alt'></i></a>
            </div>
          </div>
          <div className="footer-box">
            <h3>Opening Hours</h3>
            <p><span>Mon</span>Closed</p>
            <p><span>Tue</span>9:00 - 20:30</p>
            <p><span>Wed</span>9:00 - 20:30</p>
            <p><span>Thus</span>9:00 - 20:30</p>
            <p><span>Fri</span>9:00 - 20:30</p>
            <p><span>Sat</span>9:00 - 20:30</p>
            <p><span>Sun</span>9:00 - 20:30</p>
          </div>
          <div className="footer-box">
            <h3>Information</h3>
            <a href="#">About Us</a>
            <a href="#">Blog</a>
            <a href="#">Pesto's Gallery</a>
            <a href="#">Pesto's Talent Chefs</a>
            <a href="#">Testimonial</a>
          </div>
          <div className="footer-box">
            <h3>contact Us</h3>
            <p>+88888888888</p>
            <p>info@gmail.com <br />info@gmail.com</p>
            <p>Address: 123 Suspendis matti, Visaosang Building VST District,North America</p>
          </div>
        </div>
        <p className="copyright">&#169, 2024, Pesto's Restaurant</p>
      </div>
    </>
  )
}

export default App

