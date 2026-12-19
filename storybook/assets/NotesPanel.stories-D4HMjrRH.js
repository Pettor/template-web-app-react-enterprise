import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,a as n,z as r}from"./iframe-BRdDGlSJ.js";import{a as i,i as a,n as o,r as s,t as c}from"./AppData-Dk-Cp6wW.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),i(),o(),l=n(),t(),{expect:u,fn:d}=__STORYBOOK_MODULE_TEST__,f=[s({notes:{N1:c({title:`Plan the launch`},new Date(`2026-10-20T08:00:00Z`),`N1`)}},`N1`,{pinned:!0},new Date(`2026-10-21T08:00:00Z`)).notes.N1,c({title:`Book the venue`,body:`Ask for the big room.
Check parking.`},new Date(`2026-10-21T09:00:00Z`),`N2`)],p={component:a,title:`Input/Notes Panel`,tags:[`autodocs`],decorators:[e=>(0,l.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,l.jsx)(e,{})})]},m={notes:f,onAdd:d(),onTogglePinned:d(),onArchive:d()},h={args:m},g={args:{...m,notes:[]},play:async({canvas:e})=>{await u(e.getByTestId(`notes-panel__empty`)).toBeVisible()}},_={args:{...m,notes:[]},play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByTestId(`notes-panel__add`);await u(r).toBeDisabled(),await n.type(t.getByTestId(`notes-panel__title`),`Call the printer`),await n.type(t.getByTestId(`notes-panel__body`),`Before Friday`),await n.click(r),await u(e.onAdd).toHaveBeenCalledWith({title:`Call the printer`,body:`Before Friday`}),await u(t.getByTestId(`notes-panel__title`)).toHaveValue(``)}},v={args:m,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Unpin Plan the launch`})),await u(e.onTogglePinned).toHaveBeenCalledWith(`N1`),await n.click(t.getByRole(`button`,{name:`Archive Book the venue`})),await u(e.onArchive).toHaveBeenCalledWith(`N2`)}},y=[`Default`,`Empty`,`AddsANote`,`PinsAndArchives`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, notes: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("notes-panel__empty")).toBeVisible();
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, notes: [] },
  play: async ({ args, canvas, userEvent }) => {
    const add = canvas.getByTestId("notes-panel__add");
    await expect(add).toBeDisabled();

    await userEvent.type(canvas.getByTestId("notes-panel__title"), "Call the printer");
    await userEvent.type(canvas.getByTestId("notes-panel__body"), "Before Friday");
    await userEvent.click(add);

    await expect(args.onAdd).toHaveBeenCalledWith({ title: "Call the printer", body: "Before Friday" });
    await expect(canvas.getByTestId("notes-panel__title")).toHaveValue("");
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Unpin Plan the launch" }));
    await expect(args.onTogglePinned).toHaveBeenCalledWith("N1");

    await userEvent.click(canvas.getByRole("button", { name: "Archive Book the venue" }));
    await expect(args.onArchive).toHaveBeenCalledWith("N2");
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as AddsANote,h as Default,g as Empty,v as PinsAndArchives,y as __namedExportsOrder,p as default};