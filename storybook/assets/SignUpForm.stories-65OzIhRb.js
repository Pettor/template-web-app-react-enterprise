import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-DFoxbZlu.js";import{c as r,t as i}from"./src-N0qS4D5g.js";import{n as a,t as o}from"./SignUpForm-Bkmb27qp.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),a(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={component:o,title:`Forms/Sign Up`,decorators:[r],parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},l={loading:!1,onSubmit:()=>console.log(`onSubmit`)},u={args:l},d={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`sign-up-form__username-input`),`username`),await t.type(e.getByTestId(`sign-up-form__firstname-input`),`john`),await t.type(e.getByTestId(`sign-up-form__lastname-input`),`doe`),await t.type(e.getByTestId(`sign-up-form__email-input`),`email@provider.com`),await t.type(e.getByTestId(`sign-up-form__phonenumber-input`),`1234567890`),await t.type(e.getByTestId(`sign-up-form__password-input`),`password`),await t.type(e.getByTestId(`sign-up-form__confirmpassword-input`),`password`),await t.click(e.getByTestId(`sign-up-form__submit-button`)),await s(e.getByTestId(`sign-up-form__username-input`)).toHaveValue(`username`),await s(e.getByTestId(`sign-up-form__firstname-input`)).toHaveValue(`john`),await s(e.getByTestId(`sign-up-form__username-input`)).toHaveValue(`username`),await s(e.getByTestId(`sign-up-form__lastname-input`)).toHaveValue(`doe`),await s(e.getByTestId(`sign-up-form__email-input`)).toHaveValue(`email@provider.com`),await s(e.getByTestId(`sign-up-form__phonenumber-input`)).toHaveValue(`1234567890`),await s(e.getByTestId(`sign-up-form__password-input`)).toHaveValue(`password`),await s(e.getByTestId(`sign-up-form__confirmpassword-input`)).toHaveValue(`password`)}},f={args:l,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`sign-up-form__submit-button`)),await s(e.getByText(`We need to call you something`)).toBeInTheDocument(),await s(e.getByText(`Email must be valid`)).toBeInTheDocument(),await s(e.getByText(`Password is too short - should be 8 chars minimum`)).toBeInTheDocument(),await s(e.getByText(`Password must be confirmed`)).toBeInTheDocument()}},p={args:l,play:async({canvas:e,userEvent:t})=>{await t.type(e.getByTestId(`sign-up-form__username-input`),`username`),await t.type(e.getByTestId(`sign-up-form__email-input`),`email@provider.com`),await t.type(e.getByTestId(`sign-up-form__password-input`),`short`),await t.type(e.getByTestId(`sign-up-form__confirmpassword-input`),`short`),await t.click(e.getByTestId(`sign-up-form__submit-button`)),await s(e.getByText(`Password is too short - should be 8 chars minimum`)).toBeInTheDocument()}},m=[`Standard`,`Success`,`MissingFields`,`IncorrectPassword`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("sign-up-form__username-input"), "username");
    await userEvent.type(canvas.getByTestId("sign-up-form__firstname-input"), "john");
    await userEvent.type(canvas.getByTestId("sign-up-form__lastname-input"), "doe");
    await userEvent.type(canvas.getByTestId("sign-up-form__email-input"), "email@provider.com");
    await userEvent.type(canvas.getByTestId("sign-up-form__phonenumber-input"), "1234567890");
    await userEvent.type(canvas.getByTestId("sign-up-form__password-input"), "password");
    await userEvent.type(canvas.getByTestId("sign-up-form__confirmpassword-input"), "password");
    await userEvent.click(canvas.getByTestId("sign-up-form__submit-button"));

    await expect(canvas.getByTestId("sign-up-form__username-input")).toHaveValue("username");
    await expect(canvas.getByTestId("sign-up-form__firstname-input")).toHaveValue("john");
    await expect(canvas.getByTestId("sign-up-form__username-input")).toHaveValue("username");
    await expect(canvas.getByTestId("sign-up-form__lastname-input")).toHaveValue("doe");
    await expect(canvas.getByTestId("sign-up-form__email-input")).toHaveValue("email@provider.com");
    await expect(canvas.getByTestId("sign-up-form__phonenumber-input")).toHaveValue("1234567890");
    await expect(canvas.getByTestId("sign-up-form__password-input")).toHaveValue("password");
    await expect(canvas.getByTestId("sign-up-form__confirmpassword-input")).toHaveValue("password");
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("sign-up-form__submit-button"));

    await expect(canvas.getByText("We need to call you something")).toBeInTheDocument();
    await expect(canvas.getByText("Email must be valid")).toBeInTheDocument();
    await expect(canvas.getByText("Password is too short - should be 8 chars minimum")).toBeInTheDocument();
    await expect(canvas.getByText("Password must be confirmed")).toBeInTheDocument();
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByTestId("sign-up-form__username-input"), "username");
    await userEvent.type(canvas.getByTestId("sign-up-form__email-input"), "email@provider.com");
    await userEvent.type(canvas.getByTestId("sign-up-form__password-input"), "short");
    await userEvent.type(canvas.getByTestId("sign-up-form__confirmpassword-input"), "short");
    await userEvent.click(canvas.getByTestId("sign-up-form__submit-button"));

    await expect(canvas.getByText("Password is too short - should be 8 chars minimum")).toBeInTheDocument();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as IncorrectPassword,f as MissingFields,u as Standard,d as Success,m as __namedExportsOrder,c as default};