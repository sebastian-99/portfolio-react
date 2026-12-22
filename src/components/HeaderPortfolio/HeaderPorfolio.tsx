import { useState, type MouseEvent, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import HeaderStyles from "./HeaderPortfolio.module.css";
import { useLanguage } from "../../services/providers/LanguageProvider";
const HeaderPortfolio = () => {
  const [isShowing, setIsShowing] = useState(false);
  const [isheaderFixed, setIsHeaderFixed] = useState(false);
  const { language, toggleLanguage, selectedLanguage } = useLanguage();
  const navLanguage = selectedLanguage.nav;
  const handlerNavClick = (e: MouseEvent, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      // Pequeño retraso para que el Offcanvas inicie/complete su cierre sin pelear con el scroll
      requestAnimationFrame(() => {
        if (!isShowing) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          setIsShowing(false);
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 300);
        }
      });
    }
  };

  const handlerLanguage = (value: string) => {
    toggleLanguage(value);
    localStorage.setItem("language", value);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 30;
      setIsHeaderFixed((prev) => (prev !== scrolled ? scrolled : prev));
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header id="home">
      <Navbar
        expand="lg"
        className={`portfolio-blue-bg`}
        onToggle={(toggle) => setIsShowing(toggle)}
        expanded={isShowing}
        fixed={isheaderFixed ? "top" : undefined}
      >
        <Container
          fluid
          className="px-4 px-xs-4 px-sm-4 px-md-4 px-lg-4 px-xl-4 flex-column"
        >
          <Row className="w-100">
            <Col xs={10} sm={10} md={10} lg={4} xl={4} xxl={5}>
              <Navbar.Brand href="#home">
                <Row className="h-100">
                  <Col
                    xs={12}
                    sm={4}
                    md={5}
                    lg={5}
                    xl={5}
                    xxl={6}
                    className="d-flex align-items-center"
                  >
                    <h4 className="text-white text-wrap mb-0 text-start">
                      SEBASTIÁN AGUILAR
                    </h4>
                  </Col>
                  <Col xs={12} sm={1} md={2} lg={1} xl={1} xxl={1}>
                    <div
                      className="vr h-100 d-none d-sm-block"
                      style={{
                        width: "4px",
                        backgroundColor: "#63abe6",
                      }}
                    ></div>
                    <div className="d-grid d-sm-none align-content-center">
                      <hr
                        className="mb-1"
                        style={{
                          height: "4px",
                          backgroundColor: "#63abe6",
                        }}
                      />
                    </div>
                  </Col>
                  <Col
                    xs={12}
                    sm={4}
                    md={5}
                    lg={5}
                    xl={5}
                    xxl={5}
                    className="d-flex align-items-center"
                  >
                    <h4 className="text-white text-wrap mb-0">FRONTEND DEV</h4>
                  </Col>
                </Row>
              </Navbar.Brand>
            </Col>
            <Col
              xs={2}
              sm={2}
              md={2}
              lg={8}
              xl={8}
              xxl={7}
              className="align-items-center d-flex"
            >
              <Navbar.Toggle
                aria-controls="basic-navbar-nav"
                className="bg-info"
              />
              <Navbar.Offcanvas id="basic-navbar-nav">
                <Offcanvas.Header
                  closeButton
                  className="portfolio-blue-bg"
                ></Offcanvas.Header>
                <Offcanvas.Body className="portfolio-blue-bg">
                  <Row className="w-100">
                    <Col
                      xs={6}
                      sm={6}
                      md={6}
                      lg={6}
                      xl={8}
                      className="align-content-lg-center"
                    >
                      <Nav className="me-auto justify-content-start align-items-center">
                        <Nav.Link
                          href="#home"
                          active={false}
                          className={`${HeaderStyles["header-links"]} text-truncate`}
                          onClick={(e) => handlerNavClick(e, "home")}
                        >
                          {navLanguage.about}
                        </Nav.Link>
                        <Nav.Link
                          href="#career"
                          className={HeaderStyles["header-links"]}
                          onClick={(e) => handlerNavClick(e, "career")}
                        >
                          {navLanguage.experience}
                        </Nav.Link>
                        <Nav.Link
                          href="#projects"
                          active={false}
                          className={HeaderStyles["header-links"]}
                          onClick={(e) => handlerNavClick(e, "projects")}
                        >
                          {navLanguage.projects}
                        </Nav.Link>
                        <Nav.Link
                          href="#skills"
                          active={false}
                          className={HeaderStyles["header-links"]}
                          onClick={(e) => handlerNavClick(e, "skills")}
                        >
                          {navLanguage.skills}
                        </Nav.Link>
                        <Nav.Link
                          href="#education"
                          active={false}
                          className={HeaderStyles["header-links"]}
                          onClick={(e) => handlerNavClick(e, "education")}
                        >
                          {navLanguage.education}
                        </Nav.Link>
                      </Nav>
                    </Col>
                    <Col xs={6} sm={6} md={6} lg={6} xl={4}>
                      <Nav className="me-auto justify-content-end align-items-lg-center">
                        <NavDropdown
                          className="bg-light rounded-2 text-start text-lg-center h-100 my-4 my-lg-0"
                          title={language.toLocaleUpperCase()}
                        >
                          <NavDropdown.Item
                            className={`${language == "en" ? HeaderStyles["selected-language"] : HeaderStyles["select-language"]}`}
                            onClick={() => handlerLanguage("en")}
                          >
                            <span
                              className={`${language == "en" ? "text-white" : "text-black"}`}
                            >
                              ENGLISH / EN
                            </span>
                          </NavDropdown.Item>
                          <NavDropdown.Divider />
                          <NavDropdown.Item
                            className={`${language == "es" ? HeaderStyles["selected-language"] : HeaderStyles["select-language"]}`}
                            onClick={() => handlerLanguage("es")}
                          >
                            <span
                              className={`${language == "es" ? "text-white" : "text-black"}`}
                            >
                              ESPAÑOL / ES
                            </span>
                          </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link
                          href="#about"
                          onClick={(e) => handlerNavClick(e, "about")}
                        >
                          <Button className="col-12 text-white porfolio-blue-bg-primary">
                            {navLanguage.contactMe}
                          </Button>
                        </Nav.Link>
                      </Nav>
                    </Col>
                  </Row>
                </Offcanvas.Body>
              </Navbar.Offcanvas>
            </Col>
          </Row>
        </Container>
      </Navbar>
    </header>
  );
};

export default HeaderPortfolio;
