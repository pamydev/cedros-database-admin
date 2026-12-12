import { $div } from "@common";

export const createPanel = ({ output }: { output: string }) => {
  const divId = new $div({
    class: "PANEL",
  }).create(output).ids.div;
  return divId;
};
