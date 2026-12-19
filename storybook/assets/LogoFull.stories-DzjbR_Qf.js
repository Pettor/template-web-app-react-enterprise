import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-BRdDGlSJ.js";import{n as r,t as i}from"./LogoFull-y_zYQ4Ha.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={component:i,title:`Shared/Branding/Logo/Full`,tags:[`autodocs`]},s={args:{appName:`My App`,size:`small`},play:async({canvas:e})=>{await a(e.getByText(`My App`)).toBeInTheDocument()}},c={args:{appName:`My App`,size:`medium`},play:async({canvas:e})=>{await a(e.getByText(`My App`)).toBeInTheDocument()}},l={args:{appName:`My App`,size:`large`},play:async({canvas:e})=>{await a(e.getByText(`My App`)).toBeInTheDocument()}},u=[`FullSmall`,`FullMedium`,`FullLarge`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    appName: "My App",
    size: "small",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("My App")).toBeInTheDocument();
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    appName: "My App",
    size: "medium",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("My App")).toBeInTheDocument();
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    appName: "My App",
    size: "large",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("My App")).toBeInTheDocument();
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as FullLarge,c as FullMedium,s as FullSmall,u as __namedExportsOrder,o as default};