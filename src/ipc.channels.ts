export const ipcChannels = {
  system_accent_color: "system:get-accent-color",
  create_new_project: "api:create-new-project",
  load_projects: "api:load-projects",
  get_project_by_id: "api:get-project-by-id",
  save_mongo_connection: "api:save-mongo-connection",
  save_mongify_connection: "api:save-mongify-connection",
  list_databases: "api:list-databases",
  mongify: {
    get_collections: "mongify:get-collections",
    send_query: "mongify:send-query",
  },
  colorTheme: {
    save: "api:colorTheme:save",
    get: "api:colorTheme:get",
  },
};
