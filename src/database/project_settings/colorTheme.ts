import { IColorTheme } from "@projectTypes/contracts";
import { ipcChannels } from "../../ipc.channels";
import { Mongify } from "@cedrosdev/mongify";
const mongify = new Mongify({
  database_name: "cedros_database_admin",
});
const collection = mongify.getCollection("projects_settings");
collection.createIndex("projectId", { unique: true });

export const projectSettingsColorTheme = (ipcMain: Electron.IpcMain) => {
  // ipcChannels.colorTheme.get
  ipcMain.handle(
    ipcChannels.colorTheme.get,
    async (event, args: IColorTheme) => {
      const { projectId } = args;
      let res = await collection.find(
        {
          projectId,
        },
        { projection: { colorTheme: 1 } },
      );
      return res[0].colorTheme;
    },
  );

  // ipcChannels.colorTheme.save
  ipcMain.handle(
    ipcChannels.colorTheme.save,
    async (event, args: IColorTheme) => {
      const { projectId, colorThemeName } = args;
      await collection.update(
        {
          projectId,
        },
        {
          colorTheme: colorThemeName,
        },
        {
          upsert: true,
        },
      );
      return true;
    },
  );
};
