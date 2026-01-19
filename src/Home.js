import React from "react";
import Slider from "./Components/Slider";
import { Container, Row,Col, Card, Button } from "react-bootstrap";
import nature from './sveti.avif';
import Jumbotron from "./Components/Jumbotron";


export default function Home() {
  return (
    <>
    <Slider/>
    <Container style={{paddingTop: "3rem",paddingBottom: "3rem",padding: "3rem 0"}}>
        <div style={{backgroundColor:"#fff", width:"100%"}}>
        <Row className='g-4'>
            <Col md={4}>
            <Card style={{width:'25rem'}}>
                <Card.Img variant="top" src={nature}/>
                <Card.Body>
                    <Card.Title>Web Dev Blog</Card.Title>
                    <Card.Text>
                        Men Akhmadalieva Diloram Usmanalievna 1987 yili 15-martda tugilgan.
                    </Card.Text>
                    <Button variant="primary">Learn more</Button>
                </Card.Body>

            </Card>
            </Col>
             <Col md={4}>
            <Card style={{width:'25rem'}}>
                <Card.Img variant="top" src={nature}/>
                <Card.Body>
                    <Card.Title>Web Dev Blog</Card.Title>
                    <Card.Text>
                        Men Akhmadalieva Diloram Usmanalievna 1987 yili 15-martda tugilgan.
                    </Card.Text>
                    <Button variant="primary">Learn more</Button>
                </Card.Body>

            </Card>
            </Col>
            <Col md={4}>
            <Card style={{width:'25rem'}}>
                <Card.Img variant="top" src={nature}/>
                <Card.Body>
                    <Card.Title>Web Dev Blog</Card.Title>
                    <Card.Text>
                        Men Akhmadalieva Diloram Usmanalievna 1987 yili 15-martda tugilgan.
                    </Card.Text>
                    <Button variant="primary">Learn more</Button>
                </Card.Body>

            </Card>
            </Col>
            {/* <Col>
            <Card style={{width:'22rem'}}>
                <Card.Img variant="top" src={nature}/>
                <Card.Body>
                    <Card.Title>Web Dev Blog</Card.Title>
                    <Card.Text>
                        Men Akhmadalieva Diloram Usmanalievna 1987 yili 15-martda tugilgan.
                    </Card.Text>
                    <Button variant="primary">Learn more</Button>
                </Card.Body>

            </Card>
            </Col> */}
            
        </Row>
        </div>
    </Container>
    <Jumbotron/>
    <Container style={{marginBottom: '30px'}}>
        <Row style={{margin:'40px'}}>
            <Col md={7}>
            <img src={nature} height={400} width={600} />
            </Col>
            <Col style={{padding:'30px'}} md={5}>
            <h2>Web Developer Blog</h2>
            <p>no nlj lorem get tomorrow say good night<br/>
                 klo najdeed v v no nlj lorem get tomorrow say<br/>
                  good night klo najdeed no nlj lorem get tomorrow<br/>
                   say good night klo najdeed<br/>
                   no nlj lorem get tomorrow say good night<br/>
                 klo najdeed v v no nlj lorem get tomorrow say<br/>
                  good night klo najdeed no nlj lorem get tomorrow<br/>
                   say good night klo najdeed<br/>
                   no nlj lorem get tomorrow say good night<br/>
                 klo najdeed v v no nlj lorem get tomorrow say<br/>
                  good night klo najdeed no nlj lorem get tomorrow<br/>
                   say good night klo najdeed

            </p>
            </Col>
        </Row>

    </Container>
   
    </>
  )
}
