import { Card, Badge, Stack } from "react-bootstrap";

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

const PortfolioCard = ({
  description,
  imageRoue,
  name,
  pillsStack,
  demoUrl,
}: ProjectsCard) => {
  return (
    <Card style={{ width: "18rem" }} className="h-100">
      <Card.Img
        variant="top"
        src={imageRoue}
        className="p-2 rounded-4"
        height="150"
      />
      <Card.Body>
        <Card.Title className="fw-bold">{name}</Card.Title>
        <Card.Text className="fw-semibold">{description}</Card.Text>
        <Stack direction="horizontal" gap={2} className="flex-wrap">
          {pillsStack.map((pill) => {
            return (
              <Badge
                key={pill.name}
                pill
                style={{
                  backgroundColor: pill.color,
                  color: pill.textColor ?? "white",
                }}
                bg="undefined"
              >
                {pill.name}
              </Badge>
            );
          })}
        </Stack>
        <Stack direction="horizontal" gap={2} className="mt-4 divide-x">
          {demoUrl.demo && (
            <a
              href={demoUrl.demo}
              target="_blank"
              className="text-decoration-none"
            >
              Demo
            </a>
          )}
          {demoUrl.repo && (
            <a
              href={demoUrl.repo}
              target="_blank"
              className="text-decoration-none"
            >
              Github Repo
            </a>
          )}
        </Stack>
      </Card.Body>
    </Card>
  );
};

export default PortfolioCard;
