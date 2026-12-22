import { type ReactElement } from "react";
import {
  Stack,
  Tooltip,
  OverlayTrigger,
  type TooltipProps,
} from "react-bootstrap";

interface ImageLogo {
  name: string;
  url: string;
}

interface StackObject {
  stackArray: Array<ImageLogo>;
}

const StackLogos = ({ stackArray }: StackObject) => {
  const renderTooltip = ({
    props,
    text,
  }: {
    props: TooltipProps;
    text: string;
  }): ReactElement => {
    return (
      <Tooltip id="button-tooltip" {...props}>
        {text}
      </Tooltip>
    );
  };
  return (
    <Stack direction="horizontal" gap={3} className="flex-wrap">
      {stackArray.map((arr, index) => {
        return (
          <OverlayTrigger
            key={index}
            placement="right"
            delay={{ show: 250, hide: 400 }}
            overlay={(event) => renderTooltip({ props: event, text: arr.name })}
          >
            <img src={arr.url} alt={arr.name} height={50} width={50} />
          </OverlayTrigger>
        );
      })}
    </Stack>
  );
};

export default StackLogos;
