import { Row, Col } from "react-bootstrap";
import ContainerPortfolio from "../ContainerPortfolio/ContainerPortfolio";
import PortfolioCard from "../PortfolioCard/PorfolioCard";
import ImageAVG from "../../assets/img/projects-img/avg-portrait.png";
import ImageAVGMobil from "../../assets/img/projects-img/avg-portrait-mobil.png";
import ImageModelmania from "../../assets/img/projects-img/modelmania-portrait.png";
import ImageBullsEye from "../../assets/img/projects-img/bullseye-app-portrait.png";
import { useLanguage } from "../../services/providers/LanguageProvider";
interface ProjectsCard {
  name: string;
  description: string;
  imageRoue: string;
  pillsStack: {
    name: string;
    color: string;
    textColor?: string;
  }[];
  demoUrl: {
    demo?: string;
    repo?: string;
  };
}

const FeaturedProjectsContainer = () => {
  const { selectedLanguage } = useLanguage();
  const projectsData = selectedLanguage.projects;

  const proyectsInfo: ProjectsCard[] = [
    {
      imageRoue: ImageAVG,
      name: "Active Virtual Gym (Web)",
      description: `Subscription-based web platform designed for personalized 
          fitness and wellness, featuring video streaming for workout routines, 
          health tracking tools like BMI calculators, and customized nutrition and meal plans.`,
      pillsStack: [
        {
          name: "Laravel",
          color: "red",
        },
        {
          name: "PHP",
          color: "#4f5b93",
        },
        {
          name: "CSS",
          color: "blue",
        },
        {
          name: "Bootstrap",
          color: "purple",
        },
        {
          name: "Javascript",
          color: "#f0db4f",
          textColor: "black",
        },
        {
          name: "Jquery",
          color: "blue",
        },
      ],
      demoUrl: {
        demo: "https://avgym.mx/",
      },
    },
    {
      imageRoue: ImageAVGMobil,
      name: "Active Virtual Gym (Mobil)",
      description: `Cross-platform mobile application developed with Flutter under a subscription model, 
      designed for comprehensive fitness and wellness coaching. Features video streaming workouts, health tracking tools like weight and BMI calculators, 
      and personalized nutrition and meal plans.`,
      pillsStack: [
        {
          name: "Laravel-API",
          color: "red",
        },
        {
          name: "Dart",
          color: "#1967d2",
        },
        {
          name: "Flutter",
          color: "#1967d2",
        },
      ],
      demoUrl: {
        demo: "https://play.google.com/store/apps/details?id=com.avgym.mx",
      },
    },
    {
      imageRoue: ImageModelmania,
      name: "ModelManía (E-Commerce)",
      description: `E-commerce web platform specialized in Formula 1 and motorsports
          merchandise, including die-cast model cars, apparel, and caps.
          Integrates secure payment processing and shipping logistics to deliver
          a seamless shopping experience for racing enthusiasts.`,
      pillsStack: [
        {
          name: "Laravel-API",
          color: "red",
        },
        {
          name: "PHP",
          color: "#4f5b93",
        },
        {
          name: "CSS",
          color: "blue",
        },
        {
          name: "Bootstrap",
          color: "purple",
        },
        {
          name: "Javascript",
          color: "#f0db4f",
          textColor: "black",
        },
        {
          name: "React",
          color: "#087ea4",
        },
      ],
      demoUrl: {
        demo: "https://modelmania.mx/",
      },
    },
    {
      imageRoue: ImageBullsEye,
      name: "BullsEye",
      description: `Cross-platform mobile application designed for archery practice to track arrow counts, scoring, and sets. 
      Features structured performance recording to monitor accuracy and progress during training sessions.`,
      pillsStack: [
        {
          name: "React Native",
          color: "#087ea4",
        },
        {
          name: "Javascript",
          color: "#f0db4f",
          textColor: "black",
        },
      ],
      demoUrl: {
        repo: "https://github.com/sebastian-99/bullseye-app",
      },
    },
  ];

  proyectsInfo.forEach((project: ProjectsCard, index: number) => {
    project.description = projectsData.projects[index].description;
  });

  return (
    <ContainerPortfolio classesProps="px-4 pt-4">
      <div className="ms-0 ms-sm-1 container-scroll" id="projects">
        <h3>{projectsData.title}</h3>
        <div className="mt-4">
          <Row>
            {proyectsInfo.map((info, index) => {
              const isOne = index == 1;
              const isSecond = index == 2;
              const isThird = index == 3;
              return (
                <Col
                  key={index}
                  xs={12}
                  sm={12}
                  md={6}
                  lg={6}
                  xl={6}
                  xxl={4}
                  className={`d-flex justify-content-center ${isOne ? "mt-3 mt-md-0" : ""} ${isSecond ? "mt-3 mt-xxl-0" : ""} ${isThird ? "mt-3" : ""}`}
                >
                  <PortfolioCard {...info} />
                </Col>
              );
            })}
          </Row>
        </div>
      </div>
    </ContainerPortfolio>
  );
};

export default FeaturedProjectsContainer;
