import { type ReactElement } from "react";
import { Container } from "react-bootstrap";

interface ContainerPortfolioProps {
  children: ReactElement;
  classesProps?: string;
}

const ContainerPortfolio = ({
  children,
  classesProps,
}: ContainerPortfolioProps) => {
  return (
    <Container fluid className={`${classesProps ? classesProps : "px-4 pt-4"}`}>
      {children}
    </Container>
  );
};

export default ContainerPortfolio;
