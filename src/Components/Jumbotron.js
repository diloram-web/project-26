import React from "react";
import { Container } from "react-bootstrap";
import nature from "../sveti.avif";
import styled from "styled-components";

const Styles = styled.div`
  .jumbo {
    background: url(${nature}) no-repeat fixed bottom;
    background-size: cover;
    color: #efefef;
    height: 700px;
    position: relative;
    /* display: flex;
    align-items: center; */
    z-index:-2

  }

  .overlay {
    position: absolute;
    opacity:0,7;
    top: 0;
    left: 0;
    bottom:0;
    right:0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: -1;
  }

  /* .content {
    position: relative;
    z-index: 2;
  } */
`;

 export const Jumbotron = () => (
  <Styles>
    <div className="jumbo">
      <div className="overlay"></div>
      <Container style={{padding:"100px"}} >
        <h1>Web Developer Blog</h1>
        <p>
          no nlj lorem get tomorrow say good night klo
           najdeed v v no nlj lorem get tomorrow say good night
            klo najdeed no nlj lorem get tomorrow say good night klo najdeed
          no nlj lorem get tomorrow say good night klo
           najdeed v v no nlj lorem get tomorrow say good
            night klo najdeed no nlj lorem get tomorrow say good
             night klo najdeed
          no nlj lorem get tomorrow say good night klo najdeed
           v v no nlj lorem get tomorrow say good night klo najdeed 
           no nlj lorem get tomorrow say good night klo najdeed
             no nlj lorem get tomorrow say good night klo
           najdeed v v no nlj lorem get tomorrow say good night
            klo najdeed no nlj lorem get tomorrow say good night klo najdeed
          no nlj lorem get tomorrow say good night klo
           najdeed v v no nlj lorem get tomorrow say good
            night klo najdeed no nlj lorem get tomorrow say good
             night klo najdeed
          no nlj lorem get tomorrow say good night klo najdeed
           v v no nlj lorem get tomorrow say good night klo najdeed 
           no nlj lorem get tomorrow say good night klo najdeed
        </p>
      </Container>
    </div>
  </Styles>
);

export default Jumbotron;
