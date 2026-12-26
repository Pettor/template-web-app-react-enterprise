import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,a as n,z as r}from"./iframe-DFoxbZlu.js";import{i,n as a,r as o,t as s}from"./StorybookNavbarContentComponent-Fze1cygr.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),a(),i(),c=n(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={component:o,title:`Shared/Navigation/Navbar`,parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1},{id:`list`,enabled:!1},{id:`th-has-data-cells`,enabled:!1}]}},layout:`fullscreen`}},d={title:`This is a Header`},f={args:d,play:async({canvas:e})=>{await l(e.getByText(`This is a Header`)).toBeInTheDocument(),await l(e.getByRole(`banner`)).toBeInTheDocument()}},p={args:{...d,endElement:(0,c.jsx)(s,{})},parameters:{viewport:{value:`full`}}},m=[`Standard`,`WithComponents`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("This is a Header")).toBeInTheDocument();
    await expect(canvas.getByRole("banner")).toBeInTheDocument();
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    endElement: <StorybookNavbarContentComponent />,
  },
  parameters: { viewport: { value: "full" } },
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Standard,p as WithComponents,m as __namedExportsOrder,u as default};