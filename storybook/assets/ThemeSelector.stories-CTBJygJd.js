import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-DFoxbZlu.js";import{n as r,t as i}from"./ThemeSelector-BM3MfykE.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),r(),t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={component:i,title:`Actions/Theme Selector`},s={mode:`auto`,onSelect:e=>console.log(`Selected:`,e)},c={args:s},l={args:{...s,mode:`light`}},u={args:{...s,mode:`dark`}},d={args:s,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`radio`,{name:`Light`});await a(n).toBeInTheDocument(),await t.click(n)}},f={args:{...s,mode:`light`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`radio`,{name:`Dark`});await a(n).toBeInTheDocument(),await t.click(n)}},p=[`Auto`,`Light`,`Dark`,`SelectLight`,`SelectDark`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, mode: "light" },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, mode: "dark" },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    const lightOption = canvas.getByRole("radio", { name: "Light" });
    await expect(lightOption).toBeInTheDocument();
    await userEvent.click(lightOption);
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, mode: "light" },
  play: async ({ canvas, userEvent }) => {
    const darkOption = canvas.getByRole("radio", { name: "Dark" });
    await expect(darkOption).toBeInTheDocument();
    await userEvent.click(darkOption);
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{c as Auto,u as Dark,l as Light,f as SelectDark,d as SelectLight,p as __namedExportsOrder,o as default};