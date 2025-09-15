import styled from "styled-components"
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { SiMercedes } from "react-icons/si"

const DemoSection = () => {
  return (
    <Wrapper>
      <div className="card">
        <div className="top">
          <div className="left">
            <span className="tag">Demo</span>
            <h1>Request a Demo</h1>

            <div className="form">
              <input type="email" placeholder="Enter your email" />
              <button>Get Started</button>
            </div>
          </div>

          <div className="right">
            <img
              src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2ZpbGUlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Demo"
            />
          </div>
        </div>

        <div className="footer">
          <Details>
            <div className="brand">
              <div className="brand-name">
                <span className="logo">
                  <SiMercedes />
                </span>
                <span className="title">Triloe</span>
              </div>
              <p style={{ fontSize: "17px" }}>
                Unlock performance with data-driven campaigns, creative storytelling, and impactful branding
              </p>

              <div className="socials">
                <span>
                  <FaXTwitter />
                </span>
                <span>
                  <FaFacebookF />
                </span>
                <span>
                  <FaInstagram />
                </span>
                <span>
                  <FaLinkedinIn />
                </span>
              </div>
            </div>
          </Details>

          <Navholder>
            <div className="div">
              <h4>Explore</h4>
              <p>What We Offer</p>
              <p>Case Studies</p>
              <p>Blog & Insights</p>
              <p>Resources</p>
              <p>FAQs</p>
            </div>

            <div className="div">
              <h4>Company</h4>
              <p>Home</p>
              <p>About</p>
              <p>Service</p>
              <p>Testimonials</p>
              <p>Pricing</p>
              <p>Career</p>
            </div>

            <div className="div">
              <h4>Legal Links</h4>
              <p>Privacy Policy</p>
              <p>Cookie Policy</p>
              <p>Disclaimer</p>
              <p>Copyright</p>
            </div>
          </Navholder>
        </div>

        <div className="copyright">© Triloe Inc. All Rights Reserved.</div>
      </div>
    </Wrapper>
  )
}

export default DemoSection
const Navholder = styled.div`
  display: flex;
  width: 75%;
  justify-content: space-around;
  flex-wrap: wrap;

  .div {
    margin-bottom: 20px;

    p{
        color: #6b7280;
        font-size: 0.875rem;
        line-height: 1.6;
    }
    @media (max-width: 768px) {
      width: 100%;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }

  @media (max-width: 425px) {
    flex-wrap: wrap;
  }
`
const Details = styled.div`
  width: 100%;

  @media (max-width: 768px) {
    width: 100%;
  }
`

const Wrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #1a1a1a; 
  display: flex;
  justify-content: center;
  align-items: center;
  

  .card {
    background: #fff;
    /* border-radius: 1.5rem; */
    /* max-width: 1100px; */
    width: 100%;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    margin-top: 50px;
  }

  
  .top {
    display: flex;
    gap: 2rem;
    justify-content: space-between;
    flex-wrap: wrap;
  }

  .left {
    width: 55%;
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    justify-content: center;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .tag {
    background: #f5f5f5;
    padding: 0.3rem 0.9rem;
    border-radius: 1rem;
    font-size: 0.8rem;
    color: #444;
    width: fit-content;
  }

  h1 {
    font-size: 2.2rem;
    font-weight: 800;
    color: #020143;
    margin: 1rem 0 1.5rem 0;
    line-height: 1.2;

    @media (min-width: 1024px) {
        font-size: 2.5rem;
    }
  }

  .form {
    display: flex;
    gap: 0.5rem;
    margin: 0.5rem 0 1rem 0;
  }

  .form input {
    flex: 1;
    padding: 0.6rem 1rem;
    border-radius: 2rem;
    border: 1px solid #ddd;
    font-size: 0.9rem;
    outline: none;
    height: 30px;
  }

  .form button {
    background: #3b4bff;
    color: #fff;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 2rem;
    font-size: 0.9rem;
    cursor: pointer;
  }

  .brand-name {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-weight: 700;
    font-size: 1rem;
  }

  .logo {
    font-size: 1rem;
    background:blue;
    color:#fff;
    border-radius: 3px;
    display:flex;
    align-items:center;
  }

  .brand p {
    font-size: 1.125rem;
    color: #6b7280;
    line-height: 1.6;
    max-width: 38rem;
    margin: 0 auto;
  }

  .socials {
    display: flex;
    gap: 0.8rem;
  }

  .socials span {
    width: 32px;
    height: 32px;
    background: #f4f4f4;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .right {
    @media (max-width: 768px) {
      display: flex;
      justify-content: center;
      width: 100%;
    }
  }

  .right img {
    width: 100%;
    height: 100%;
    border-radius: 1rem;
    object-fit: cover;
    @media (max-width: 768px) {
      width: 300px;
      height: 300px;
    }
  }


  .footer {
    display: flex;
    width: 100%;
    gap: 2rem;
    margin-top: 1rem;
    @media (max-width: 768px) {
      flex-wrap: wrap;
    }
  }

  .footer h4 {
    font-size: 0.9rem;
    font-weight: 700;
    margin-bottom: 0.8rem;
  }

  .footer p {
    font-size: 0.85rem;
    color: #555;
    margin: 0.3rem 0;
    cursor: pointer;
    width: 100%;
    display: flex;
    justify-content: space-between;
  }


  .copyright {
    text-align: center;
    font-size: 0.8rem;
    color: #555;
    border-top: 1px solid #eee;
    padding-top: 1rem;
    margin-top: 1rem;
  }
`
