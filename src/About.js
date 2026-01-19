import React from "react";
//import {Jumbotron} from 'react-bootstrap';
import {Jumbotron} from "./Components/Jumbotron";
import { Container } from "react-bootstrap";
import home from "./home3.jpg"


export const About =() => (
  <>
  <div style={{height:"100%"}}>
   <h1>About page</h1>;
   <Jumbotron />
   <Container style={{padding:"80px"}}>
    <img src={home}/>
    <h1>My First project</h1>
    <p>
       Enjoy the full power of Drive on your computer. Files are automatically kept<br/> up-to-date and protected in Drive. Available for Windows and macOS.
       Enjoy the full power of Drive on your computer. Files are automatically kept <br/>up-to-date and protected in Drive. Available for Windows and macOS.
       Enjoy the full power of Drive on your computer. Files are automatically kept<br/> up-to-date and protected in Drive. Available for Windows and macOS.
    </p>
   </Container>
   </div>
  </>
 
)
export default About;