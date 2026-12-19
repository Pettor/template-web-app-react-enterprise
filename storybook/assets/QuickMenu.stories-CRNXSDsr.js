import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-BRdDGlSJ.js";import{n as r,t as i}from"./QuickMenu-DJo1dj72.js";import{c as a,t as o}from"./src-ZCzJLYSZ.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),r(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={component:i,title:`Actions/Quick Menu`,tags:[`autodocs`],decorators:[a]},l={onSettings:()=>console.log(`onSettings`),onLogout:()=>console.log(`onLogout`),onSearch:()=>console.log(`onSearch`)},u={args:l},d={args:l,play:async({canvas:e,userEvent:t})=>{let n=e.getByTestId(`quick-menu__search-button`),r=e.getByTestId(`quick-menu__settings-button`),i=e.getByTestId(`quick-menu__logout-button`);await s(n).toBeInTheDocument(),await s(r).toBeInTheDocument(),await s(i).toBeInTheDocument(),await t.click(n),await t.click(r),await t.click(i)}},f=[`Default`,`Interaction`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    const searchButton = canvas.getByTestId("quick-menu__search-button");
    const settingsButton = canvas.getByTestId("quick-menu__settings-button");
    const logoutButton = canvas.getByTestId("quick-menu__logout-button");

    await expect(searchButton).toBeInTheDocument();
    await expect(settingsButton).toBeInTheDocument();
    await expect(logoutButton).toBeInTheDocument();

    await userEvent.click(searchButton);
    await userEvent.click(settingsButton);
    await userEvent.click(logoutButton);
  },
} satisfies Story`,...d.parameters?.docs?.source}}}})))()}p();export{u as Default,d as Interaction,f as __namedExportsOrder,c as default};