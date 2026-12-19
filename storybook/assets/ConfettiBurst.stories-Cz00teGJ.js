import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,R as n,a as r,z as i}from"./iframe-BRdDGlSJ.js";import{n as a,t as o}from"./button-DvClQkUw.js";import{n as s,t as c}from"./ConfettiBurst-BQNc8RSB.js";function l(){let[e,t]=(0,u.useState)(0);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(c,{active:e>0},e),(0,d.jsx)(o,{onPress:()=>t(e=>e+1),children:`Celebrate 🎉`})]})}var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),u=n(),a(),s(),d=r(),t(),{expect:f,within:p}=__STORYBOOK_MODULE_TEST__,m={component:c,title:`Display/Confetti Burst`,tags:[`autodocs`],decorators:[e=>(0,d.jsx)(`div`,{className:`bg-surface relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl`,children:(0,d.jsx)(e,{})})]},h={active:!0},g={args:h,play:async({canvasElement:e})=>{await f(e.querySelectorAll(`span`).length).toBe(36)}},_={args:{...h,pieces:12}},v={render:()=>(0,d.jsx)(l,{}),play:async({canvasElement:e})=>{let t=p(e);await f(t.getByRole(`button`,{name:/Celebrate/})).toBeInTheDocument()}},y=[`Default`,`Small`,`Replay`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("span").length).toBe(36);
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, pieces: 12 },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <ReplayExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: /Celebrate/ })).toBeInTheDocument();
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Default,v as Replay,_ as Small,y as __namedExportsOrder,m as default};