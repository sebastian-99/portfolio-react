import ContainerPortfolio from "../ContainerPortfolio/ContainerPortfolio";
import StackLogos from "../StackLogos/StackLogos";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../../services/providers/LanguageProvider";
//////////////////////////////////////////////////////////////////////
import JavaScriptImg from "../../assets/img/javascript-logo.png";
import TypeScript from "../../assets/img/typescript-logo.png";
import PHPLogo from "../../assets/img/php-logo.png";
import DartLogo from "../../assets/img/dart-logo.png";
import HtmlLogo from "../../assets/img/html-logo.png";
import CssLogo from "../../assets/img/css-logo.png";
//////////////////////////////////////////////////////////////////////
import ReactLogo from "../../assets/img/react-logo.png";
import LaravelLogo from "../../assets/img/laravel-logo.png";
import FlutterLogo from "../../assets/img/flutter-logo.png";
import ExpoLog from "../../assets/img/expo-go-logo.png";
import JquaryLogo from "../../assets/img/jquery-logo.png";
import BoostrapLogo from "../../assets/img/bootstrap-logo.png";
//////////////////////////////////////////////////////////////////////
import MariadbLogo from "../../assets/img/mariadb-logo.png";
import MySqlLogo from "../../assets/img/mysql-logo.png";
//////////////////////////////////////////////////////////////////////
import GitLogo from "../../assets/img/git-logo.png";
import VisualStudioLogo from "../../assets/img/visual-studio-code-logo.png";
import GeminiLogo from "../../assets/img/gemini-logo.png";

interface ImageLogo {
  title: string;
  imagesLogo: ImageLogoItem[];
}

interface ImageLogoItem {
  name: string;
  url: string;
}

const SkillsContainer = () => {
  const { selectedLanguage } = useLanguage();
  const skillsData = selectedLanguage.skills;

  const lenguagesArr: ImageLogo = {
    title: skillsData.skills[0],
    imagesLogo: [
      {
        url: JavaScriptImg,
        name: "JavaScript",
      },
      {
        url: TypeScript,
        name: "TypeScript",
      },
      {
        url: PHPLogo,
        name: "PHP",
      },
      {
        url: DartLogo,
        name: "Dart",
      },
      {
        url: HtmlLogo,
        name: "HTML5",
      },
      {
        url: CssLogo,
        name: "CSS3",
      },
    ],
  };

  const frameworksArr: ImageLogo = {
    title: skillsData.skills[1],
    imagesLogo: [
      {
        url: ReactLogo,
        name: "React",
      },
      {
        url: LaravelLogo,
        name: "Laravel",
      },
      {
        url: FlutterLogo,
        name: "Flutter",
      },
      {
        url: ExpoLog,
        name: "Expo",
      },
      {
        name: "Jquery",
        url: JquaryLogo,
      },
      {
        name: "Bootstrap",
        url: BoostrapLogo,
      },
    ],
  };

  const databaseArr: ImageLogo = {
    title: skillsData.skills[2],
    imagesLogo: [
      {
        name: "MariaDB",
        url: MariadbLogo,
      },
      {
        name: "MySQL",
        url: MySqlLogo,
      },
    ],
  };

  const toolsArr: ImageLogo = {
    title: skillsData.skills[3],
    imagesLogo: [
      {
        name: "Git",
        url: GitLogo,
      },
      {
        name: "Visual Studio Code",
        url: VisualStudioLogo,
      },
      {
        name: "Google Gemini",
        url: GeminiLogo,
      },
    ],
  };

  return (
    <ContainerPortfolio>
      <div id="skills" className="container-scroll">
        <h3>{skillsData.title}</h3>
        <div className="mt-4">
          <h5>{lenguagesArr.title}</h5>
          <StackLogos stackArray={lenguagesArr.imagesLogo} />
        </div>
        <div className="mt-4">
          <h5>{frameworksArr.title}</h5>
          <StackLogos stackArray={frameworksArr.imagesLogo} />
        </div>
        <div className="mt-4">
          <h5>{databaseArr.title}</h5>
          <StackLogos stackArray={databaseArr.imagesLogo} />
        </div>
        <div className="mt-4">
          <h5>{toolsArr.title}</h5>
          <StackLogos stackArray={toolsArr.imagesLogo} />
        </div>
        <div className="mt-4 container-scroll" id="education">
          <h5>{skillsData.education.title}</h5>
          {skillsData.education.educations.map((education, index) => {
            return (
              <p className="fw-semibold" key={index}>
                <FontAwesomeIcon icon={faAngleRight} size="lg" />
                {education.degree} -
                <span className="fw-bold ms-1">{education.college}</span>
              </p>
            );
          })}
        </div>
        <div className="mt-4">
          <h5>{skillsData.certifications.title}</h5>
          {skillsData.certifications.certifications.map(
            (certification, index) => {
              return (
                <p className="fw-semibold text-break" key={index}>
                  <FontAwesomeIcon icon={faAngleRight} size="lg" />
                  {certification.name}
                  <a
                    className="ms-1"
                    href="https://coursera.org/verify/professional-cert/BUFYO3CZH59F"
                    target="_blank"
                  >
                    {certification.url}
                  </a>
                </p>
              );
            },
          )}
        </div>
      </div>
    </ContainerPortfolio>
  );
};

export default SkillsContainer;
