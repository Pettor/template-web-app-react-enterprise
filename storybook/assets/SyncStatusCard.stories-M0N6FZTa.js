import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,a as n,z as r}from"./iframe-DFoxbZlu.js";import{n as i,t as a}from"./SyncStatusCard-2XaBmL50.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{r(),i(),o=n(),t(),{expect:s,fn:c}=__STORYBOOK_MODULE_TEST__,l=Date.parse(`2026-10-21T10:00:00Z`),u={component:a,title:`Display/Sync Status Card`,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{className:`w-64 p-4`,children:(0,o.jsx)(e,{})})]},d={now:l,status:{state:`synced`,method:`folder`,folderName:`app-data`,lastSyncedAt:`2026-10-21T09:55:00Z`},onPress:c()},f={args:d,play:async({canvas:e})=>{await s(e.getByText(`Synced 5 minutes ago`)).toBeVisible()}},p={args:{...d,status:{state:`synced`,method:`github`,folderName:`you/app-data`,lastSyncedAt:`2026-10-21T09:59:50Z`}}},m={args:{...d,status:{state:`local`,method:`local`}},play:async({canvas:e})=>{await s(e.getByText(`Only on this device`)).toBeVisible()}},h={args:{...d,status:{state:`syncing`,method:`github`,folderName:`you/app-data`}}},g={args:{...d,status:{state:`synced`,method:`github`,folderName:`you/app-data`,lastSyncedAt:`2026-10-21T09:58:00Z`,hasPendingChanges:!0}}},_={args:{...d,status:{state:`needs-permission`,method:`folder`,folderName:`app-data`}}},v={args:{...d,status:{state:`outdated`,method:`github`,folderName:`you/app-data`,folderVersion:2}},play:async({canvas:e})=>{await s(e.getByText(`Update to keep syncing`)).toBeVisible()}},y={args:{...d,status:{state:`error`,method:`github`,folderName:`you/app-data`,error:`Bad credentials`}},play:async({canvas:e})=>{await s(e.getByText(`Sync problem`)).toBeVisible(),await s(e.getByText(`Bad credentials`)).toBeVisible()}},b={args:{...d,variant:`icon`},play:async({canvas:e})=>{await s(e.getByRole(`button`,{name:`Synced 5 minutes ago. app-data`})).toBeVisible()}},x={args:d,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByTestId(`sync-status`)),await s(e.onPress).toHaveBeenCalled()}},S=[`Synced`,`SyncedJustNow`,`LocalOnly`,`Syncing`,`PendingChanges`,`NeedsPermission`,`Outdated`,`SyncError`,`Icon`,`OpensSettings`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Synced 5 minutes ago")).toBeVisible();
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    status: { state: "synced", method: "github", folderName: "you/app-data", lastSyncedAt: "2026-10-21T09:59:50Z" },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, status: { state: "local", method: "local" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Only on this device")).toBeVisible();
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, status: { state: "syncing", method: "github", folderName: "you/app-data" } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    status: {
      state: "synced",
      method: "github",
      folderName: "you/app-data",
      lastSyncedAt: "2026-10-21T09:58:00Z",
      hasPendingChanges: true,
    },
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, status: { state: "needs-permission", method: "folder", folderName: "app-data" } },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    status: { state: "outdated", method: "github", folderName: "you/app-data", folderVersion: 2 },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Update to keep syncing")).toBeVisible();
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    status: { state: "error", method: "github", folderName: "you/app-data", error: "Bad credentials" },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Sync problem")).toBeVisible();
    await expect(canvas.getByText("Bad credentials")).toBeVisible();
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, variant: "icon" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Synced 5 minutes ago. app-data" })).toBeVisible();
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("sync-status"));
    await expect(args.onPress).toHaveBeenCalled();
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{b as Icon,m as LocalOnly,_ as NeedsPermission,x as OpensSettings,v as Outdated,g as PendingChanges,y as SyncError,f as Synced,p as SyncedJustNow,h as Syncing,S as __namedExportsOrder,u as default};