import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-DFoxbZlu.js";import{c as r,t as i}from"./src-N0qS4D5g.js";import{n as a,t as o}from"./ForgotPasswordForm-Dr6QWG5q.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),a(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={component:o,title:`Forms/Forgot Password`,decorators:[r],parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},l={loading:!1,onSubmit:()=>console.log(`onSubmit`)},u={args:l},d={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`forgot-password-form__email-input`),`email@provider.com`),await t.click(e.getByTestId(`forgot-password-form__submit-button`)),await s(e.getByTestId(`forgot-password-form__email-input`)).toHaveValue(`email@provider.com`)}},f={args:l,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`forgot-password-form__submit-button`)),await s(e.getByText(`Email must be valid`)).toBeInTheDocument()}},p=[`Standard`,`Success`,`IncorrectEmail`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("forgot-password-form__email-input"), "email@provider.com");
    await userEvent.click(canvas.getByTestId("forgot-password-form__submit-button"));

    await expect(canvas.getByTestId("forgot-password-form__email-input")).toHaveValue("email@provider.com");
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("forgot-password-form__submit-button"));

    await expect(canvas.getByText("Email must be valid")).toBeInTheDocument();
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as IncorrectEmail,u as Standard,d as Success,p as __namedExportsOrder,c as default};