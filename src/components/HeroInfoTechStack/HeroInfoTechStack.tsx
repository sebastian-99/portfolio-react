import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import ReactLogo from "../../assets/img/react-logo.png";
import JavascriptLogo from "../../assets/img/javascript-logo.png";
import TypescriptLogo from "../../assets/img/typescript-logo.png";
import BootstrapLogo from "../../assets/img/bootstrap-logo.png";
import Jquery from "../../assets/img/jquery-logo.png";
import styleCSS from "./HeroInfoTechStack.module.css";
import { useLanguage } from "../../services/providers/LanguageProvider";

const HeroInfoTechStack = () => {
  const { selectedLanguage } = useLanguage();
  const heroLanguage = selectedLanguage.hero;
  return (
    <Container
      fluid
      className={`p-4 justify-content-center rounded-4 ${styleCSS["glassmorphism-card"]}`}
    >
      <h5 className="text-white text-center">{heroLanguage.techStack}</h5>
      <Row className="mt-3">
        <Col
          xs={4}
          sm={4}
          md={4}
          lg={4}
          xl={4}
          xxl={4}
          className="d-flex flex-column justify-content-center"
        >
          <Image fluid src={ReactLogo} />
          <h5 className="text-center text-white mt-1 text-truncate">React</h5>
        </Col>
        <Col
          xs={4}
          sm={4}
          md={4}
          lg={4}
          xl={4}
          xxl={4}
          className="d-flex flex-column justify-content-center"
        >
          <Image fluid src={JavascriptLogo} />
          <h5 className="text-center text-white mt-1 text-truncate">
            Javascript
          </h5>
        </Col>
        <Col
          xs={4}
          sm={4}
          md={4}
          lg={4}
          xl={4}
          xxl={4}
          className="d-flex flex-column justify-content-center"
        >
          <Image fluid src={TypescriptLogo} />
          <h5 className="text-center text-white mt-1 text-truncate">
            Typescript
          </h5>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col className="d-flex flex-column justify-content-center">
          <Image fluid src={Jquery} />
          <h5 className="text-center text-white mt-1 text-truncate">Jquery</h5>
        </Col>
        <Col className="d-flex flex-column justify-content-center">
          <Image fluid src={BootstrapLogo} />
          <h5 className="text-center text-white mt-1 text-truncate">
            Bootstrap
          </h5>
        </Col>
        {/* <Col className="d-flex flex-column justify-content-center">3</Col> */}
      </Row>
    </Container>
  );
};

export default HeroInfoTechStack;
