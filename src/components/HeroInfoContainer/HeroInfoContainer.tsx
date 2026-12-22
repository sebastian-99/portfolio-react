import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import HeroInfoTechStack from "../HeroInfoTechStack/HeroInfoTechStack";
import { useLanguage } from "../../services/providers/LanguageProvider";
const HeroInfoContainer = () => {
  const scrollProjectsHandler = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const { selectedLanguage } = useLanguage();
  const heroLanguage = selectedLanguage.hero;
  return (
    <Container fluid className="px-3 py-5 portfolio-blue-bg">
      <Row className="ms-0 ms-sm-1">
        <Col
          xs={12}
          sm={12}
          md={6}
          lg={12}
          xl={6}
          xxl={6}
          className="align-content-xxl-center"
        >
          <h3 className="text-white">
            {heroLanguage.greeting} Sebastián Aguilar
          </h3>
          <h5 className="text-white">{heroLanguage.role}</h5>
          <p className="text-white">{heroLanguage.about}</p>
          <Button
            className="porfolio-blue-bg-primary me-3"
            onClick={scrollProjectsHandler}
          >
            {heroLanguage.btnProjects}
          </Button>
          <Button
            className="bg-transparent"
            style={{ borderColor: "#2a929b" }}
            href={`https://drive.google.com/uc?export=download&id=${heroLanguage.btnCV.url}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {heroLanguage.btnCV.title}
          </Button>
        </Col>
        <Col
          xs={12}
          sm={12}
          md={6}
          lg={12}
          xl={6}
          xxl={6}
          className="mt-4 mt-md-0 mt-lg-4 mt-xl-0"
        >
          <HeroInfoTechStack />
        </Col>
      </Row>
    </Container>
  );
};

export default HeroInfoContainer;
