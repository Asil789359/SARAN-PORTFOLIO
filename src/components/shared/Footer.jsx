import { motion } from "framer-motion";
import React from "react";
import Headline from "./modules/Headline";
import styled from "styled-components";
import { marginPage } from "../../styles/globalCustom";

const Container = styled.div`
  ${marginPage};
  .home-section {
    margin: 0 auto;
    width: 100%;
    display: flex;
    flex-flow: column nowrap;
    align-items: center;
  }
  .contact {
    /* margin-top: 20vh; */
    padding-bottom: 15vh;
    @media (max-width: 750px) {
      padding-bottom: 12vh;
    }
    .footer-body {
      width: 100%;
      height: 60vh;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      flex-direction: column;
      .important-word {
        font-family: "Ginger";
        position: relative;
        overflow: hidden;
        padding: 0 10px;
        text-transform: uppercase;
        .word {
          margin-left: 6%;
          color: ${({ theme }) => theme.colors.primary1};
          display: inline-block;
          position: relative;
          transition: transform ease-in-out 0.3s;
          &:hover {
            transform: translateY(-100%);
          }
          span.post, a {
            color: ${({ theme }) => theme.colors.primary1};
            position: absolute;
            left: 0;
            top: 100%;
          }
        }
      }
      .text-h1 {
        display: flex;
        align-items: baseline;
        flex-flow: row nowrap;
        text-transform: uppercase;
        font-family: "Ginger";
        font-size: 14vw;
        line-height: 0.9;
        @media (max-width: 750px) {
          font-size: 18vw;
        }
      }
    }
    .right {
      display: flex;
      gap: 16px;
    }
    .small-line {
      font-size: 10px;
      margin-top: -20px;
      width: 100%;
      display: flex;
      flex-flow: row nowrap;
      align-items: center;
      justify-content: space-between;
      @media (max-width: 750px) {
        .left {
          display: none;
        }
      }

      .socials {
        display: flex;
        flex-flow: row wrap;
        list-style: none;
        gap: 24px;
        @media (max-width: 750px) {
          justify-content: space-between;
          li {
            margin: 5px 6px;
            font-size: 10px;
          }
        }
      }
    }
  }
`;

const item = {
  visible: { y: 0 },
  hidden: { y: "100%" },
};

const Footer = () => {
  return (
    <Container>
      <div className="home-section contact">
        <Headline name="work together" />
        <div className="footer-body">
          <motion.a href="tel:+917010256486" className="text-h1">
            Call me
          </motion.a>
          <motion.div
            className="text-h1 important-word"
            variants={item}
            exit={item.hidden}
            transition={{ type: "tween", duration: 0.6, ease: "circOut" }}
          >
            <span className="text-h1">
              an
              <br/>
              <span className="word">
                <span> email</span>
                <a href="tel:+917010256486" className="post"> +917010256486</a>
              </span>
            </span>
          </motion.div>
        </div>
        <div className="separator"></div>
        <div className="small-line">
@2024
          <ul className="socials">
            {/* <li>
              <a
                className="text-link"
                href="https://www.linkedin.com/in/cathy-dolle/?originalSubdomain=fr"
                target="_blank"
              >
                linkedin
              </a>
            </li> */}
            <li>
              <a
                className="text-link"
                href="https://x.com/AsilRabide2674"
                target="_blank"
              >
                twitter
              </a>
            </li>
            <li>
              <a
                className="text-link"
                href="https://www.instagram.com/_star_boy_saran/"
                target="_blank"
              >
                instagram
              </a>
            </li>
            <li>
              <a
                className="text-link"
                href="https://discord.gg/MNSR6Cxpk2"
                target="_blank"
              >
                discord
              </a>
            </li>
          </ul>
          {/* <div className="right">
            <Link className="text-link" to="/cgv">
              CGV
            </Link>
            <Link className="text-link" to="/mentions">
              Mentions légales
            </Link>
          </div> */}
        </div>
      </div>
    </Container>
  );
};

export default Footer;
