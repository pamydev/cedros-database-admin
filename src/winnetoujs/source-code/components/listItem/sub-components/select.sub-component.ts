import { $option, $select } from "@common";
import { W } from "winnetoujs";

interface ISelect {
  options: { label: string; value: number | string }[];
  onchange: Function;
  output: string;
}
export function createSelect(arg0: ISelect): string {
  const select = new $select({
    onchange: W.fx(() => {
      arg0.onchange();
    }),
    class: "sub-component select",
  }).create(arg0.output).ids.select;
  const options = arg0.options;
  options.forEach((option) => {
    new $option({ content: option.label, value: option.value }).create(select);
  });
  return select;
}
