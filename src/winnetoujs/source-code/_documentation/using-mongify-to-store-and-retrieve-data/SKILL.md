---
name: using-mongify-to-store-and-retrieve-data
description: A guide on how to use Mongify for storing and retrieving data efficiently from winnetoujs frontend to electron.
---

The `./src/preload.ts` can load electron node api and create custom functions and methods in frontend winnetou javascript using `contextBridge.exposeInMainWorld`. This add powerful new tools to browser, accessing "backend" node functions in `window`. By this way, we do not need a real server backend running in our electron app.

# preload database interface

To store or retrieve data from local mongify, use `database` interface from `window` served by `preload.ts`.

## Creating new window api

Just add new api inside database const and create it ipc channel properly.

```typescript
export const database = {
  colorTheme: {
    save: (args: any): Promise<any> =>
      ipcRenderer.invoke(ipcChannels.colorTheme.save, args),
    get: (): Promise<any> => ipcRenderer.invoke(ipcChannels.colorTheme.get),
  },
  // ...
```

In `./types/contracts.d.ts` we must create the interface to work with it.

```typescript
export const database = {
  colorTheme: {
    save: (args: IColorTheme): Promise<string> =>
      ipcRenderer.invoke(ipcChannels.colorTheme.save, args),
    get: (args: IColorTheme): Promise<string> =>
      ipcRenderer.invoke(ipcChannels.colorTheme.get, args),
  },

// contracts.d.ts
export interface IColorTheme {
  projectId: string;
}
```

Even if interface turns out to be small, create it in contracts.d.ts to ensure code pattern.

## Navigating (for humans being)

To navigate in api, just do `go to reference` in ipcChannel, it will show were in code this channel is implemented. Default is `./src/database.ts` but it can overflow to other files.

## Electron side (server side like)

The powerful of electron is in `./src`. It can use node methods to interact with any function, method, driver, command or program of operational system.

It can send response to `window` in frontend with `ipcMain.handle`.

> it's like app.get or app.post in express

> always use `// ipcChannels.colorTheme.get` because when folding handlings we can read command

```typescript
import { IColorTheme } from "@projectTypes/contracts";
import { ipcChannels } from "../../ipc.channels";

export const projectSettingsColorTheme = (ipcMain: Electron.IpcMain) => {
  // ipcChannels.colorTheme.get
  ipcMain.handle(
    ipcChannels.colorTheme.get,
    async (event, args: IColorTheme) => {
      console.log({ event }, "Inside get of api color theme");
      return true;
    },
  );

  // ipcChannels.colorTheme.save
  ipcMain.handle(
    ipcChannels.colorTheme.save,
    async (event, args: IColorTheme) => {
      console.log({ event }, "Inside save color theme api");
      return true;
    },
  );
};
```

## Mongify

To use mongify, do

```typescript
import { Mongify } from "@cedrosdev/mongify";
const mongify = new Mongify({
  database_name: "cedros_database_admin",
});
const collection = mongify.getCollection("projects_settings");
collection.createIndex("projectId", { unique: true });
// ...
const { projectId } = args;
let res = await collection.find(
  {
    projectId,
  },
  { projection: { colorTheme: 1 } },
);
return res[0].colorTheme;
```
