import React from "react";
import styled from "styled-components";
import {
  FaRegLightbulb,
  FaBullhorn,
  FaChartLine,
  FaRegFileAlt,
} from "react-icons/fa";

const Solutions = () => {
  return (
    <Container>
      <div className="section">
        <div className="card">
          <div className="left">
            <span className="tag">Our Services</span>
            <h1>Our Marketing Solutions</h1>
            <p>
              We deliver tailored marketing solutions designed to scale your
              brand and drive measurable results.
            </p>
            <button className="cta">
              Read More <span>➔</span>
            </button>
          </div>

          <div className="right">
            <div className="service">
              <FaRegLightbulb className="icon" />
              <div>
                <h3>Brand Consulting</h3>
                <p>
                  We shape your brand's voice and vision using insights,
                  creativity, and market understanding.
                </p>
              </div>
            </div>

            <div className="service">
              <FaChartLine className="icon" />
              <div>
                <h3>Performance Marketing</h3>
                <p>
                  ROI-focused campaigns designed to maximize conversions and
                  drive measurable business growth.
                </p>
              </div>
            </div>

            <div className="service">
              <FaRegFileAlt className="icon" />
              <div>
                <h3>Content Marketing</h3>
                <p>
                  Content that not only engages but also builds brand loyalty
                  and fosters long-term relationships with your audience.
                </p>
              </div>
            </div>

            <div className="service">
              <FaBullhorn className="icon" />
              <div>
                <h3>Campaign Development</h3>
                <p>
                  Our integrated campaigns are strategically designed to drive
                  meaningful engagement and achieve tangible outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Solutions;

const Container = styled.div`
  width: 100%;
  height: 40rem;
  background: #1a1a1a;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow-y: hidden;

  @media (max-width: 425px) {
    padding-top: 300px;
    padding-bottom: 300px;
   
  }

  @media (max-width: 768px) {
    padding-top: 70px;
    padding-bottom: 70px;
     height: 100%;
  }

  .section {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: auto;
  }

  .card {
    width: 100%;
    /* max-width: 900px; */
    background: white;
    /* border-radius: 1rem; */
    padding: 2rem;
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    min-height: 320px;

    @media (max-width: 768px) {
      flex-wrap: wrap;
    }
  }

  .left {
    width: 40%;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .tag {
    background: #f4f4f4;
    padding: 0.2rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    color: #555;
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

  p {
    font-size: 1.125rem;
    color: #6b7280;
    line-height: 1.6;
    max-width: 32rem;
    margin: 0 auto;
  }

  .cta {
    background: #3b4bff;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 25px;
    font-size: 0.85rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    height: 50px;
  }

  .right {
    width: 55%;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .service {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .service .icon {
    font-size: 1.1rem;
    color: #555;
    /* margin-top: 0.12rem; */
  }

  .service h3 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #151515;
    margin-bottom: -20px;
  }

  .service p {
    color: #6b7280;
    font-size: 0.875rem;
    line-height: 1.6;
    margin-top: 20px;
  }
`;