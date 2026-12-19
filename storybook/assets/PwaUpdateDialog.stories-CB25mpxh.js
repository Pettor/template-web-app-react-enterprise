import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,a as n,i as r,r as i,z as a}from"./iframe-BRdDGlSJ.js";import{n as o,t as s}from"./button-DvClQkUw.js";import{f as c,i as l,p as u,t as d,u as f}from"./src-ZCzJLYSZ.js";function p(e,t,n,r){return[e.formatMessage({description:`PwaUpdateDialog: toast - update available`,defaultMessage:`A new version of {appName} is available`,id:`WMIsMz`},{appName:t}),{onClose:n,actionProps:{children:e.formatMessage({description:`PwaUpdateDialog: button - update`,defaultMessage:`Update`,id:`kaheVZ`}),onPress:r}}]}var m,h,g,_,v,y;function b(){return(b=e((()=>{a(),o(),c(),d(),i(),m=n(),t(),{expect:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Feedback/PWA Update`,decorators:[f,l]},v={render:()=>{let e=r();return(0,m.jsx)(s,{onPress:()=>{let[t,n]=p(e,`App`,()=>console.log(`onClose`),()=>console.log(`onUpdate`));u(t,n)},children:`Show Toast`})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Show Toast`}));let n=g(document.body);await h(await n.findByText(/A new version of App is available/i)).toBeInTheDocument(),await h(await n.findByRole(`button`,{name:/update/i})).toBeInTheDocument()}},y=[`UpdateDialog`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const intl = useIntl();
    return (
      <Button
        onPress={() => {
          const [msg, opts] = PwaUpdateDialogProps(
            intl,
            "App",
            () => console.log("onClose"),
            () => console.log("onUpdate")
          );
          toast(msg, opts);
        }}
      >
        Show Toast
      </Button>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show Toast" }));

    const body = within(document.body);
    await expect(await body.findByText(/A new version of App is available/i)).toBeInTheDocument();
    await expect(await body.findByRole("button", { name: /update/i })).toBeInTheDocument();
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as UpdateDialog,y as __namedExportsOrder,_ as default};