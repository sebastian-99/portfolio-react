import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileCode, faAngleRight } from "@fortawesome/free-solid-svg-icons";

interface Projects {
  name: string;
  points: string[];
}

interface CareerListProjectsProps {
  projects: Projects[];
}

const CareerListProjects = ({ projects }: CareerListProjectsProps) => {
  return (
    <ul className="ps-2 ps-sm-3 list-unstyled">
      {projects.map((project, index) => {
        return (
          <li key={index} className={`${index > 0 ? "mt-4" : ""}`}>
            <div className="mt-3">
              <div className="fw-semibold">
                <h5>
                  <FontAwesomeIcon
                    icon={faFileCode}
                    className="me-2"
                    size="lg"
                    color="#132237"
                  />
                  {project.name}
                </h5>
              </div>
              <ul className="list-unstyled ps-4">
                {project.points.map((point, index) => {
                  return (
                    <li className="mb-2" key={index}>
                      <FontAwesomeIcon
                        icon={faAngleRight}
                        className="me-2"
                        size="lg"
                      />
                      {point}
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default CareerListProjects;
