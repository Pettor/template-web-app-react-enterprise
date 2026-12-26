import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,a as n,i as r,r as i,z as a}from"./iframe-DFoxbZlu.js";import{n as o,t as s}from"./button-DbDmlUOv.js";import{f as c,i as l,p as u,t as d,u as f}from"./src-N0qS4D5g.js";function p(e,t){return[e.formatMessage({description:`PwaOfflineDialog: toast - ready to work offline`,defaultMessage:`Ready to work offline`,id:`Q9Hkx1`}),{onClose:t}]}var m,h,g,_,v,y;function b(){return(b=e((()=>{a(),c(),o(),d(),i(),m=n(),t(),{expect:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Feedback/PWA Offline`,decorators:[f,l]},v={render:()=>{let e=r();return(0,m.jsx)(s,{onPress:()=>{let[t,n]=p(e,()=>console.log(`onClose`));u(t,n)},children:`Show Toast`})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Show Toast`}));let n=g(document.body);await h(await n.findByText(/ready to work offline/i)).toBeInTheDocument()}},y=[`OfflineDialog`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const intl = useIntl();
    return (
      <Button
        onPress={() => {
          const [msg, opts] = PwaOfflineDialogProps(intl, () => console.log("onClose"));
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
    await expect(await body.findByText(/ready to work offline/i)).toBeInTheDocument();
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as OfflineDialog,y as __namedExportsOrder,_ as default};