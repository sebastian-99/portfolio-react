import HeaderPortfolio from "./components/HeaderPortfolio/HeaderPorfolio";
import HeroInfoContainer from "./components/HeroInfoContainer/HeroInfoContainer";
import CareerContainer from "./components/CareerContainer/CareerContainer";
import FeaturedProjectsContainer from "./components/FeaturedProjectsContainer/FeaturedProjectsContainer";
import SkillsContainer from "./components/SkillsContainer/SkillsContainer";
import FooterPortfolio from "./components/FooterPortfolio/FooterPortfolio";
import LanguageProvider from "./services/providers/LanguageProvider";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function App() {
  return (
    <>
      <LanguageProvider>
        <main className="container-fluid g-0 bg-light">
          <HeaderPortfolio />
          <Row className="g-0">
            <Col xs={12} sm={12} md={12} lg={7} xl={8} xxl={8}>
              <HeroInfoContainer />
              <CareerContainer />
              <FeaturedProjectsContainer />
            </Col>
            <Col xs={12} sm={12} md={12} lg={5} xl={4} xxl={4}>
              <SkillsContainer />
            </Col>
          </Row>
          <FooterPortfolio />
        </main>
      </LanguageProvider>
    </>
  );
}

export default App;
