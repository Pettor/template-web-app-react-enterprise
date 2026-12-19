import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,a as n,i as r,r as i,z as a}from"./iframe-BRdDGlSJ.js";import{n as o,t as s}from"./button-DvClQkUw.js";import{f as c,i as l,p as u,t as d,u as f}from"./src-ZCzJLYSZ.js";function p(e,t,n,r){return[e.formatMessage({description:`SyncOutdatedDialog: toast - a newer version of the app has synced, so this one paused syncing`,defaultMessage:`Sync paused: update {appName} to keep syncing`,id:`uhG3jP`},{appName:t}),{variant:`warning`,timeout:0,onClose:n,description:e.formatMessage({description:`SyncOutdatedDialog: toast - explains why syncing stopped and what Update does`,defaultMessage:`Another device synced with a newer version. Update to keep syncing; your changes stay here until then.`,id:`uZ8KMn`}),actionProps:{children:e.formatMessage({description:`SyncOutdatedDialog: button - load the newest version of the app`,defaultMessage:`Update`,id:`tv/aHl`}),onPress:r}}]}var m,h,g,_,v,y;function b(){return(b=e((()=>{a(),o(),c(),d(),i(),m=n(),t(),{expect:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Feedback/Sync Outdated`,tags:[`autodocs`],decorators:[f,l]},v={render:()=>{let e=r();return(0,m.jsx)(s,{onPress:()=>{let[t,n]=p(e,`App`,()=>console.log(`onClose`),()=>console.log(`onUpdate`));u(t,n)},children:`Show Toast`})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Show Toast`}));let n=g(document.body);await h(await n.findByText(/Sync paused: update App to keep syncing/i)).toBeInTheDocument(),await h(await n.findByRole(`button`,{name:/update/i})).toBeInTheDocument()}},y=[`OutdatedDialog`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const intl = useIntl();
    return (
      <Button
        onPress={() => {
          const [msg, opts] = SyncOutdatedDialogProps(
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
    await expect(await body.findByText(/Sync paused: update App to keep syncing/i)).toBeInTheDocument();
    await expect(await body.findByRole("button", { name: /update/i })).toBeInTheDocument();
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as OutdatedDialog,y as __namedExportsOrder,_ as default};