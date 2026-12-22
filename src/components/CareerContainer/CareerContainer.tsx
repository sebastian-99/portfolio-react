import ContainerPortfolio from "../ContainerPortfolio/ContainerPortfolio";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faPerson } from "@fortawesome/free-solid-svg-icons";
import CareerListProjects from "../CareerListProjects/CareerListProjects";
import { useLanguage } from "../../services/providers/LanguageProvider";

const CareerContainer = () => {
  const { selectedLanguage, language } = useLanguage();

  const careerData = selectedLanguage.career;

  const projectsJob = careerData.job;

  const projectsIndependent = careerData.independent;

  const independentTitle =
    language == "en" ? "Independent Projects" : "Proyectos Independiente";

  return (
    <ContainerPortfolio>
      <div className="ms-0 ms-sm-1 container-scroll" id="career">
        <div>
          <h3>{careerData.title}</h3>
          <div className="mt-4">
            <h4 className="mb-4">
              <FontAwesomeIcon
                icon={faBriefcase}
                className="me-2 text-"
                size="lg"
                color="#2a929b"
              />
              Rutinas Funcionales Integradas S.A de C.V (2022 - 2026)
            </h4>
            <CareerListProjects projects={projectsJob} />
          </div>
        </div>
        <div className="mt-4">
          <div>
            <h4 className="mb-4">
              <FontAwesomeIcon
                icon={faPerson}
                className="me-2"
                size="lg"
                color="#2a929b"
              />
              {independentTitle}
            </h4>
            <CareerListProjects projects={projectsIndependent} />
          </div>
        </div>
      </div>
    </ContainerPortfolio>
  );
};

export default CareerContainer;
