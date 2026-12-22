import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Stack from "react-bootstrap/Stack";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faMailBulk,
  faLocationDot,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../../services/providers/LanguageProvider";
const FooterPortfolio = () => {
  const { selectedLanguage } = useLanguage();
  const footerData = selectedLanguage.footer;
  return (
    <footer
      id="about"
      className="portfolio-blue-bg mt-4 p-3"
      style={{ height: "auto", width: "auto" }}
    >
      <h3 className="text-white text-center">{footerData.title}</h3>

      <Stack className="align-items-center mt-3 mb-4 mb-sm-3">
        <FontAwesomeIcon icon={faLocationDot} color="white" className="mb-2" />
        <p className="text-white">
          Temoaya, <span className="fw-semibold">Estado De México</span> /
          Venustiano Carranza,{" "}
          <span className="fw-semibold">Ciudad De México</span>
        </p>
        <FontAwesomeIcon icon={faGlobe} color="white" className="mb-2" />
        <p className="text-white fw-bold mb-0 fs-5">Mexico</p>
      </Stack>
      <Row className="text-center">
        <Col xs={12} md={6} className="mb-4 mb-md-0">
          <FontAwesomeIcon icon={faPhone} color="white" className="mb-2" />
          <Stack
            direction="horizontal"
            gap={3}
            className="justify-content-center"
          >
            <a href="tel:+525567739793" className="text-white">
              +52 556 773 9793
            </a>
            <a href="tel:+522206021781" className="text-white">
              +52 220 602 1781
            </a>
          </Stack>
        </Col>
        <Col xs={12} md={6}>
          <FontAwesomeIcon icon={faMailBulk} color="white" className="mb-2" />
          <Stack
            direction="horizontal"
            gap={3}
            className="justify-content-center"
          >
            <a href="mailto:seadc99@hotmail.com" className="text-white">
              seadc99@hotmail.com
            </a>
            <a href="mailto:al221810693@gmail.com" className="text-white">
              al221810693@gmail.com
            </a>
          </Stack>
        </Col>
      </Row>
    </footer>
  );
};

export default FooterPortfolio;
