import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as c}from"./iframe-BlJgP5YJ.js";import{c as P}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const W="_toast_axi0q_1",z="_info_axi0q_14",E="_success_axi0q_19",I="_warning_axi0q_24",M="_danger_axi0q_29",B="_entering_axi0q_34",V="_exiting_axi0q_37",O="_icon_axi0q_41",F="_content_axi0q_51",A="_title_axi0q_56",H="_description_axi0q_62",$="_closeBtn_axi0q_68",U="_topRight_axi0q_89",X="_topLeft_axi0q_90",Y="_topCenter_axi0q_91",G="_bottomRight_axi0q_92",J="_bottomLeft_axi0q_93",K="_bottomCenter_axi0q_94",t={toast:W,info:z,success:E,warning:I,danger:M,entering:B,exiting:V,icon:O,content:F,title:A,description:H,closeBtn:$,topRight:U,topLeft:X,topCenter:Y,bottomRight:G,bottomLeft:J,bottomCenter:K},Q=P(t.toast,{variants:{variant:{info:t.info,success:t.success,warning:t.warning,danger:t.danger}},defaultVariants:{variant:"info"}}),Z={info:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:18,height:18,children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})}),success:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:18,height:18,children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),warning:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:18,height:18,children:e.jsx("path",{fillRule:"evenodd",d:"M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",clipRule:"evenodd"})}),danger:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:18,height:18,children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",clipRule:"evenodd"})})},n=c.forwardRef(({variant:o="info",title:p,description:l,dismissible:S,onDismiss:d,icon:D,color:r,className:u,style:m,...s},i)=>{const a=r?{...m,"--toast-accent":r}:{...m};return e.jsxs("div",{ref:i,className:`${Q({variant:o})} ${u||""}`,style:a,role:"alert",...s,children:[e.jsx("span",{className:t.icon,children:D??Z[o??"info"]}),e.jsxs("div",{className:t.content,children:[p&&e.jsx("div",{className:t.title,children:p}),l&&e.jsx("div",{className:t.description,children:l})]}),S&&e.jsx("button",{type:"button",className:t.closeBtn,onClick:d,"aria-label":"Dismiss",children:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:14,height:14,children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})})]})});n.displayName="Toast";n.__docgenInfo={description:"",methods:[],displayName:"Toast",props:{title:{required:!1,tsType:{name:"string"},description:""},description:{required:!1,tsType:{name:"string"},description:""},dismissible:{required:!1,tsType:{name:"boolean"},description:""},onDismiss:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},color:{required:!1,tsType:{name:"string"},description:""},variant:{defaultValue:{value:'"info"',computed:!1},required:!1}},composes:["VariantProps"]};const k=c.createContext(null),ee={"top-right":t.topRight,"top-left":t.topLeft,"top-center":t.topCenter,"bottom-right":t.bottomRight,"bottom-left":t.bottomLeft,"bottom-center":t.bottomCenter},L=({children:o,position:p="top-right",maxToasts:l=5})=>{const[S,d]=c.useState([]),D=c.useRef(0),r=c.useCallback(s=>{d(i=>i.map(a=>a.id===s?{...a,exiting:!0}:a)),setTimeout(()=>{d(i=>i.filter(a=>a.id!==s))},250)},[]),u=c.useCallback(s=>{const i=s.id??`toast-${++D.current}`,a={...s,id:i,exiting:!1};return d(N=>{const g=[...N,a];return g.length>l?g.slice(g.length-l):g}),s.duration&&s.duration>0&&setTimeout(()=>r(i),s.duration),i},[l,r]),m=c.useMemo(()=>({addToast:u,removeToast:r}),[u,r]);return e.jsxs(k.Provider,{value:m,children:[o,e.jsx("div",{className:ee[p],children:S.map(s=>e.jsx("div",{className:s.exiting?t.exiting:t.entering,children:e.jsx(n,{variant:s.variant,title:s.title,description:s.description,dismissible:!0,onDismiss:()=>r(s.id)})},s.id))})]})};L.displayName="ToastProvider";L.__docgenInfo={description:"",methods:[],displayName:"ToastProvider",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},position:{required:!1,tsType:{name:"union",raw:`| "top-right"
| "top-left"
| "top-center"
| "bottom-right"
| "bottom-left"
| "bottom-center"`,elements:[{name:"literal",value:'"top-right"'},{name:"literal",value:'"top-left"'},{name:"literal",value:'"top-center"'},{name:"literal",value:'"bottom-right"'},{name:"literal",value:'"bottom-left"'},{name:"literal",value:'"bottom-center"'}]},description:"",defaultValue:{value:'"top-right"',computed:!1}},maxToasts:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5",computed:!1}}}};const te=()=>{const o=c.useContext(k);if(!o)throw new Error("useToast must be used within a ToastProvider");return o},re={title:"Components/Toast",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:["info","success","warning","danger"]},title:{control:"text"},description:{control:"text"},dismissible:{control:"boolean"},color:{control:"color"}},args:{title:"Toast Title",description:"This is a toast notification message."}},v={args:{variant:"info"}},h={args:{variant:"success"}},f={args:{variant:"warning"}},x={args:{variant:"danger"}},_={args:{variant:"info",description:void 0}},T={args:{variant:"success",title:void 0,description:"Operation completed successfully."}},C={args:{variant:"warning",dismissible:!0,title:"Unsaved changes",description:"You have unsaved changes that will be lost."}},w={args:{variant:"info",dismissible:!0,title:"Notification",description:"Click the X to dismiss."},parameters:{docs:{description:{story:"Provide `onDismiss` callback to handle dismiss action."}}}},b={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,maxWidth:380},children:[e.jsx(n,{variant:"info",title:"Info",description:"This is an informational message."}),e.jsx(n,{variant:"success",title:"Success",description:"Operation completed successfully."}),e.jsx(n,{variant:"warning",title:"Warning",description:"Please review before proceeding."}),e.jsx(n,{variant:"danger",title:"Error",description:"Something went wrong. Please try again."})]})},y={args:{variant:"info",title:"Custom Icon",description:"This toast uses a custom icon.",icon:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:18,height:18,children:e.jsx("path",{d:"M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"})})}},j={args:{variant:"info",color:"#7c3aed",title:"Custom Color",description:"This toast uses a custom accent color."}},R={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,maxWidth:380},children:[e.jsx(n,{variant:"info",color:"#7c3aed",title:"Purple",description:"Custom purple accent."}),e.jsx(n,{variant:"success",color:"#0EA5E9",title:"Sky",description:"Custom sky accent."}),e.jsx(n,{variant:"warning",color:"#F43F5E",title:"Rose",description:"Custom rose accent."}),e.jsx(n,{variant:"danger",color:"#10B981",title:"Emerald",description:"Custom emerald accent."})]})},se=()=>{const{addToast:o}=te();return e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>o({variant:"info",title:"Info",description:"This is informational.",duration:3e3}),children:"Info"}),e.jsx("button",{onClick:()=>o({variant:"success",title:"Success",description:"Saved!",duration:3e3}),children:"Success"}),e.jsx("button",{onClick:()=>o({variant:"warning",title:"Warning",description:"Check your input.",duration:3e3}),children:"Warning"}),e.jsx("button",{onClick:()=>o({variant:"danger",title:"Error",description:"Failed to save.",duration:3e3}),children:"Danger"})]})},q={render:()=>e.jsx(L,{position:"top-right",children:e.jsx(se,{})}),parameters:{docs:{description:{story:"Wrap your app with `ToastProvider` and use `useToast` hook to show toasts."}}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info"
  }
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success"
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning"
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger"
  }
}`,...x.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    description: undefined
  }
}`,..._.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success",
    title: undefined,
    description: "Operation completed successfully."
  }
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning",
    dismissible: true,
    title: "Unsaved changes",
    description: "You have unsaved changes that will be lost."
  }
}`,...C.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    dismissible: true,
    title: "Notification",
    description: "Click the X to dismiss."
  },
  parameters: {
    docs: {
      description: {
        story: "Provide \`onDismiss\` callback to handle dismiss action."
      }
    }
  }
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 8,
    maxWidth: 380
  }}>
      <Toast variant="info" title="Info" description="This is an informational message." />
      <Toast variant="success" title="Success" description="Operation completed successfully." />
      <Toast variant="warning" title="Warning" description="Please review before proceeding." />
      <Toast variant="danger" title="Error" description="Something went wrong. Please try again." />
    </div>
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    title: "Custom Icon",
    description: "This toast uses a custom icon.",
    icon: <svg viewBox="0 0 20 20" fill="currentColor" width={18} height={18}>
        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
      </svg>
  }
}`,...y.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    color: "#7c3aed",
    title: "Custom Color",
    description: "This toast uses a custom accent color."
  }
}`,...j.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 8,
    maxWidth: 380
  }}>
      <Toast variant="info" color="#7c3aed" title="Purple" description="Custom purple accent." />
      <Toast variant="success" color="#0EA5E9" title="Sky" description="Custom sky accent." />
      <Toast variant="warning" color="#F43F5E" title="Rose" description="Custom rose accent." />
      <Toast variant="danger" color="#10B981" title="Emerald" description="Custom emerald accent." />
    </div>
}`,...R.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <ToastProvider position="top-right">
      <ToastDemo />
    </ToastProvider>,
  parameters: {
    docs: {
      description: {
        story: "Wrap your app with \`ToastProvider\` and use \`useToast\` hook to show toasts."
      }
    }
  }
}`,...q.parameters?.docs?.source}}};const ce=["Info","Success","Warning","Danger","TitleOnly","DescriptionOnly","Dismissible","WithDismissHandler","Variants","WithCustomIcon","CustomColor","CustomColorsRow","Interactive"];export{j as CustomColor,R as CustomColorsRow,x as Danger,T as DescriptionOnly,C as Dismissible,v as Info,q as Interactive,h as Success,_ as TitleOnly,b as Variants,f as Warning,y as WithCustomIcon,w as WithDismissHandler,ce as __namedExportsOrder,re as default};
