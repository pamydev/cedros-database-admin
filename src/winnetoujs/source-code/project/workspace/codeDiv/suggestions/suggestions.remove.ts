import { state } from "./suggestions.state";
export const removeSuggestionsBox = () => {
  document.getElementById("div-win-suggestion-box")?.remove();
  state.isSuggestionsBoxVisible = false;
};
