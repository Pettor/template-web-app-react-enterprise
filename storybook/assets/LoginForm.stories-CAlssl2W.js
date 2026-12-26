import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-DFoxbZlu.js";import{n as r,t as i}from"./LoginForm-BOS9yGqB.js";import{c as a,t as o}from"./src-N0qS4D5g.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),o(),r(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={component:i,title:`Forms/Login`,decorators:[a],parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},l={loading:!1,onForgotPassword:()=>console.log(`handleForgotPassword`),onSignUp:()=>console.log(`handleSignUp`),onSubmit:()=>console.log(`onSubmit`)},u={args:l},d={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`login-form__email-input`),`email@provider.com`),await t.type(e.getByTestId(`login-form__password-input`),`password`),await t.click(e.getByTestId(`login-form__submit-button`)),await s(e.getByTestId(`login-form__email-input`)).toHaveValue(`email@provider.com`),await s(e.getByTestId(`login-form__password-input`)).toHaveValue(`password`)}},f={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`login-form__password-input`),`password`),await t.click(e.getByTestId(`login-form__submit-button`)),await s(e.getByText(`Email must be valid`)).toBeInTheDocument()}},p={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`login-form__email-input`),`incorrect`),await t.type(e.getByTestId(`login-form__password-input`),`password`),await t.click(e.getByTestId(`login-form__submit-button`)),await s(e.getByText(`Email must be valid`)).toBeInTheDocument()}},m={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`login-form__email-input`),`email@provider.com`),await t.click(e.getByTestId(`login-form__submit-button`)),await s(e.getByText(`Password is too short - should be 8 chars minimum`)).toBeInTheDocument()}},h=[`Standard`,`Success`,`EmailMissing`,`EmailInvalid`,`PasswordMissing`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("login-form__email-input"), "email@provider.com");
    await userEvent.type(canvas.getByTestId("login-form__password-input"), "password");
    await userEvent.click(canvas.getByTestId("login-form__submit-button"));

    await expect(canvas.getByTestId("login-form__email-input")).toHaveValue("email@provider.com");
    await expect(canvas.getByTestId("login-form__password-input")).toHaveValue("password");
  },
} satisfies Story`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("login-form__password-input"), "password");
    await userEvent.click(canvas.getByTestId("login-form__submit-button"));

    await expect(canvas.getByText("Email must be valid")).toBeInTheDocument();
  },
} satisfies Story`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("login-form__email-input"), "incorrect");
    await userEvent.type(canvas.getByTestId("login-form__password-input"), "password");
    await userEvent.click(canvas.getByTestId("login-form__submit-button"));

    await expect(canvas.getByText("Email must be valid")).toBeInTheDocument();
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("login-form__email-input"), "email@provider.com");
    await userEvent.click(canvas.getByTestId("login-form__submit-button"));

    await expect(canvas.getByText("Password is too short - should be 8 chars minimum")).toBeInTheDocument();
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as EmailInvalid,f as EmailMissing,m as PasswordMissing,u as Standard,d as Success,h as __namedExportsOrder,c as default};