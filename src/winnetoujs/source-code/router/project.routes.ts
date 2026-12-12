import { hideScreens } from "@helpers/hideScreens.helper";
import { leftMenu, manualMenuEffect } from "@leftMenu";
import { addConnectionScreen } from "@projectScreens/addConnection/addConnectionScreen";
import { mongoConnectionScreen } from "@projectScreens/addConnection/mongoConnectionScreen";
import { mongifyConnectionScreen } from "@projectScreens/addConnection/mongifyConnectionScreen";
import { redisConnectionScreen } from "@projectScreens/addConnection/redisConnectionScreen";
import { projectWorkspaceScreen } from "@projectScreens/workspace/workspace";
import { Router } from "winnetoujs/modules/router";
import { projectSettingsScreen } from "@projectScreens/settings/settings";

export const projectRouter = (routes = {}) => {
  return {
    workspace: {
      go(projectId: string) {
        Router.navigate(`/screen/workspace/${projectId}`);
      },
      set() {
        routes["/screen/workspace/:projectId"] = (projectId: string) => {
          leftMenu.renderProjectMenu(projectId);
          hideScreens();
          manualMenuEffect("workspace");
          projectWorkspaceScreen.render(projectId);
        };
      },
    },
    settings: {
      go(projectId: string) {
        Router.navigate(`/screen/settings/${projectId}`);
      },
      set() {
        routes["/screen/settings/:projectId"] = (projectId: string) => {
          hideScreens();
          manualMenuEffect("project-settings");
          projectSettingsScreen.render(projectId);
        };
      },
    },
    add_connection: {
      go(projectId: string) {
        Router.navigate(`/screen/add-connection/${projectId}`);
      },
      set() {
        routes["/screen/add-connection/:projectId"] = (projectId: string) => {
          leftMenu.renderProjectMenu(projectId);
          hideScreens();
          manualMenuEffect("add-connection");
          addConnectionScreen.render(projectId);
        };
      },
    },
    add_mongo_connection: {
      go(projectId: string) {
        Router.navigate(`/screen/add-mongo-connection/${projectId}`);
      },
      set() {
        routes["/screen/add-mongo-connection/:projectId"] = (
          projectId: string,
        ) => {
          hideScreens();
          mongoConnectionScreen.render(projectId);
        };
      },
    },
    add_redis_connection: {
      go(projectId: string) {
        Router.navigate(`/screen/add-redis-connection/${projectId}`);
      },
      set() {
        routes["/screen/add-redis-connection/:projectId"] = (
          projectId: string,
        ) => {
          hideScreens();
          redisConnectionScreen.render(projectId);
        };
      },
    },
    add_mongify_connection: {
      go(projectId: string) {
        Router.navigate(`/screen/add-mongify-connection/${projectId}`);
      },
      set() {
        routes["/screen/add-mongify-connection/:projectId"] = (
          projectId: string,
        ) => {
          hideScreens();
          mongifyConnectionScreen.render(projectId);
        };
      },
    },
  };
};
