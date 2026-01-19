import React from "react";
import { Carousel } from "react-bootstrap";
import home from '../sveti.avif';

export default function Slider() {
  return (
   <Carousel>
       <Carousel.Item style={{"height": "700px"}}>
        <img
            className="d-block w-100"
            src={home}
            alt="first slide"
        />
        <Carousel.Caption>
            <h3>Diloram Akhmadaliev Web Devolopment </h3>
            <p>2026 year</p>
        </Carousel.Caption>
       </Carousel.Item>
       <Carousel.Item style={{"height": "700px"}}>
        <img
            className="d-block w-100"
            src={home}
            alt="first slide"
        />
        <Carousel.Caption>
            <h3>Diloram Akhmadaliev Web Devolopment </h3>
            <p>2026 year</p>
        </Carousel.Caption>
       </Carousel.Item>
       <Carousel.Item style={{"height": "700px"}}>
        <img
            className="d-block w-100"
            src={home}
            alt="first slide"
        />
        <Carousel.Caption>
            <h3>Diloram Akhmadaliev Web Devolopment </h3>
            <p>2026 year</p>
        </Carousel.Caption>
       </Carousel.Item>
   </Carousel>
  );
}
