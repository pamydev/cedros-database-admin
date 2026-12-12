import { $backgroundImage, $div, $image } from "@common";
import { createIcon } from "@icons";
import { ChevronRight, IconNode } from "lucide";
import { createSelect } from "./sub-components/select.sub-component";

interface IListItem {
  output: string;
  label: string;
  subLabel?: string;
  icon?: IconNode;
  imageURL?: string;
  chevronRight?: boolean;
  onclick?: string;
  select?: {
    enabled: boolean;
    options: { label: string; value: string }[];
    onchange: Function;
  };
}

export const createListItem = (args0: IListItem): { rightItemId: string } => {
  const output = new $div({
    class: `LIST-ITEM`,
    onclick: args0.onclick,
  }).create(args0.output).ids.div;

  const leftDiv = new $div({
    class: `LEFT ${args0.subLabel && "atTop"}`,
  }).create(output).ids.div;

  if (args0.icon) {
    new $div({
      class: "ICON",
      content: createIcon(args0.icon),
    }).create(leftDiv);
  } else if (args0.imageURL) {
    new $backgroundImage({
      imageUrl: args0.imageURL,
      class: "IMAGE-ICON",
    }).create(leftDiv);
  }

  const label = new $div({
    class: "LABEL",
  }).create(leftDiv).ids.div;

  new $div({
    content: args0.label,
    class: "LABEL-TEXT",
  }).create(label);

  if (args0.subLabel) {
    new $div({
      content: args0.subLabel,
      class: "SUB-LABEL-TEXT",
    }).create(label);
  }

  const rightDiv = new $div({
    class: "RIGHT",
  }).create(output).ids.div;

  const id = mountRightSpace(args0, rightDiv);

  return { rightItemId: id };
};

function mountRightSpace(args0: IListItem, rightDiv: string): string {
  if (args0.select?.enabled) {
    const selectId = createSelect({
      onchange: args0.select.onchange,
      options: args0.select.options,
      output: rightDiv,
    });
    return selectId;
  }

  if (args0.chevronRight !== false) {
    const chevronId = new $div({
      class: "CHEVRON-RIGHT",
      content: createIcon(ChevronRight, {
        simple: true,
      }),
    }).create(rightDiv).ids.div;
    return chevronId;
  }
}
