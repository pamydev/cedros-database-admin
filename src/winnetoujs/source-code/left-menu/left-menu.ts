import { $div, $span } from "../common/common.wcto";
import { W } from "winnetoujs";
import {
  Info,
  Plus,
  FolderKanban,
  FolderCode,
  ClipboardPenLine,
  Logs,
  Settings,
  Power,
  SquareDashedBottomCode,
} from "lucide";
import { $menuItem, $menuSeparator } from "./menu-item.wcto";
import { createIcon } from "../helpers/icons.helper";
import { appRouter } from "../router/router";

class LeftMenu {
  private leftSpaceContainer: string;
  private leftMenuSpace: string;
  private messageBoxSpace: string;
  private messageBox: string;

  constructor() {
    this.renderLeftSpace();
    this.renderMessageBox();
  }
  private output: string;

  private renderLeftSpace() {
    this.leftSpaceContainer = new $div({ class: "leftSpaceContainer" }).create(
      "#app",
    ).ids.div;
    this.leftMenuSpace = new $div({ style: "height:100%" }).create(
      this.leftSpaceContainer,
    ).ids.div;
    this.messageBoxSpace = new $div().create(this.leftSpaceContainer).ids.div;
  }

  private renderMessageBox() {
    this.messageBox = new $div({
      class: "messageBox",
    }).create(this.messageBoxSpace).ids.div;
  }

  public addMessageToMessageBox = (arg0: { message: string }) => {
    const { message } = arg0;
    new $span({ content: message }).create(this.messageBox, { clear: true });
  };

  render() {
    const output = new $div({
      class: "left-menu",
    }).create(this.leftMenuSpace, { clear: true }).ids.div;

    this.output = output;

    new $div({
      class: "__header",
    }).create(output);

    new $menuItem(
      {
        ariaLabel: "Add Project",
        icon: createIcon(Plus),
        label: "Add Project",
        onclick: W.fx((self: HTMLElement) => {
          appRouter.methods.addProject.go();
        }, "this"),
      },
      { identifier: "add-project" },
    ).create(output);

    new $menuSeparator().create(output);

    new $menuItem(
      {
        ariaLabel: "Select Project",
        icon: createIcon(FolderKanban, {
          color: "red",
        }),
        label: "Select Project",
        onclick: W.fx((self: HTMLElement) => {
          appRouter.methods.selectProject.go();
        }, "this"),
      },
      { identifier: "select-project" },
    ).create(output);

    new $menuItem(
      {
        ariaLabel: "About",
        icon: createIcon(Info, {
          color: "blue",
        }),
        label: "About",
        onclick: W.fx((self: HTMLElement) => {
          appRouter.methods.about.go();
        }, "this"),
      },
      { identifier: "about" },
    ).create(output);
    this.buttonEffect();
  }

  renderProjectMenu(_id: string) {
    const output = this.output;
    new $div({
      class: "__header",
    }).create(output, { clear: true });

    new $menuItem(
      {
        ariaLabel: "Workspace",
        icon: createIcon(SquareDashedBottomCode, { color: "blue" }),
        label: "Workspace",
        onclick: W.fx(() => {
          appRouter.methods.workspace.go(_id);
        }),
      },
      { identifier: "workspace" },
    ).create(output);

    new $menuItem(
      {
        ariaLabel: "Add connection",
        icon: createIcon(ClipboardPenLine, { color: "grey" }),
        label: "Add connection",
        onclick: W.fx((self: HTMLElement) => {
          appRouter.methods.add_connection.go(_id);
        }, "this"),
      },
      { identifier: "add-connection" },
    ).create(output);

    new $menuItem(
      {
        ariaLabel: "Show database log entries",
        icon: createIcon(Logs, { color: "black" }),
        label: "Show database log entries",
        onclick: W.fx((self: HTMLElement) => {
          // appRouter.methods.projectHome.go();
        }, "this"),
      },
      { identifier: "show-database-log-entries" },
    ).create(output);

    new $menuSeparator().create(output);

    new $menuItem(
      {
        ariaLabel: "Project settings",
        icon: createIcon(Settings, { color: "yellow" }),
        label: "Project settings",
        onclick: W.fx((self: HTMLElement) => {
          // appRouter.methods.projectHome.go();
          appRouter.methods.settings.go(_id);
        }, "this"),
      },
      { identifier: "project-settings" },
    ).create(output);

    new $menuItem(
      {
        ariaLabel: "Close project",
        icon: createIcon(Power, { color: "grey" }),
        label: "Close project",
        onclick: W.fx((self: HTMLElement) => {
          // appRouter.methods.projectHome.go();
        }, "this"),
      },
      { identifier: "close-project" },
    ).create(output);

    this.buttonEffect();
  }

  private buttonEffect() {
    document
      .querySelectorAll<HTMLElement>(".left-menu button")
      .forEach((item) => {
        item.addEventListener("pointerdown", () => {
          document
            .querySelectorAll<HTMLElement>(".left-menu button")
            .forEach((btn) => {
              btn.classList.remove("is-active");
            });
          item.classList.add("is-active");
        });
      });
  }
}

export const leftMenu = new LeftMenu();
export const addMessageToMessageBox = leftMenu.addMessageToMessageBox;
export const manualMenuEffect = (identifier: string) => {
  document
    .querySelectorAll<HTMLElement>(".left-menu button")
    .forEach((item) => {
      item.classList.remove("is-active");
    });
  const el = document.getElementById(`menuItem-win-${identifier}`);
  if (el) {
    el.classList.add("is-active");
  }
};
