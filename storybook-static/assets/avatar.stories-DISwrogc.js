import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as N,r as T}from"./iframe-BlJgP5YJ.js";import{c as $}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const O="_avatar_v051e_1",D="_circle_v051e_9",V="_rounded_v051e_12",B="_square_v051e_15",J="_image_v051e_19",L="_fallback_v051e_25",M="_initials_v051e_35",U="_icon_v051e_39",W="_xs_v051e_44",X="_sm_v051e_50",P="_md_v051e_56",F="_lg_v051e_62",G="_xl_v051e_68",H="_status_v051e_75",K="_online_v051e_80",Q="_offline_v051e_83",Y="_away_v051e_86",Z="_busy_v051e_89",aa="_group_v051e_127",s={avatar:O,circle:D,rounded:V,square:B,image:J,fallback:L,initials:M,icon:U,xs:W,sm:X,md:P,lg:F,xl:G,status:H,online:K,offline:Q,away:Y,busy:Z,group:aa},sa=$(s.avatar,{variants:{size:{xs:s.xs,sm:s.sm,md:s.md,lg:s.lg,xl:s.xl},shape:{circle:s.circle,rounded:s.rounded,square:s.square}},defaultVariants:{size:"md",shape:"circle"}}),e=N.forwardRef(({src:f,alt:b="",fallback:_,icon:y,status:v,size:S,shape:k,color:x,className:j,style:A,onError:q},I)=>{const[z,w]=T.useState(!1),h=!!f&&!z,C=()=>{w(!0),q?.()},E=v?`${s.status} ${s[v]}`:"",g=x&&!h?{backgroundColor:x}:{},R=()=>h?a.jsx("img",{src:f,alt:b,className:s.image,onError:C}):_?a.jsx("span",{className:`${s.fallback} ${s.initials}`,style:g,children:_}):y?a.jsx("span",{className:`${s.fallback} ${s.icon}`,style:g,children:y}):a.jsx("span",{className:`${s.fallback} ${s.initials}`,style:g,children:"?"});return a.jsxs("span",{ref:I,className:`${sa({size:S,shape:k})} ${j||""}`,style:A,children:[R(),v&&a.jsx("span",{className:E})]})});e.displayName="Avatar";e.__docgenInfo={description:"",methods:[],displayName:"Avatar",props:{src:{required:!1,tsType:{name:"string"},description:""},alt:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},fallback:{required:!1,tsType:{name:"string"},description:""},icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},status:{required:!1,tsType:{name:"union",raw:'"online" | "offline" | "away" | "busy"',elements:[{name:"literal",value:'"online"'},{name:"literal",value:'"offline"'},{name:"literal",value:'"away"'},{name:"literal",value:'"busy"'}]},description:""},color:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},onError:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}},composes:["VariantProps"]};const oa={title:"Components/Avatar",component:e,tags:["autodocs"],argTypes:{size:{control:"select",options:["xs","sm","md","lg","xl"]},shape:{control:"select",options:["circle","rounded","square"]},status:{control:"select",options:[void 0,"online","offline","away","busy"]},color:{control:"color"},fallback:{control:"text"},alt:{control:"text"}}},r={args:{src:"https://i.pravatar.cc/150?u=1",alt:"User avatar"}},t={args:{fallback:"JD"}},n={args:{icon:"👤"}},c={args:{src:"https://i.pravatar.cc/150?u=2",alt:"Online user",status:"online"}},o={render:()=>a.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[a.jsx(e,{src:"https://i.pravatar.cc/150?u=3",alt:"Online",status:"online"}),a.jsx(e,{src:"https://i.pravatar.cc/150?u=4",alt:"Offline",status:"offline"}),a.jsx(e,{src:"https://i.pravatar.cc/150?u=5",alt:"Away",status:"away"}),a.jsx(e,{src:"https://i.pravatar.cc/150?u=6",alt:"Busy",status:"busy"})]})},l={render:()=>a.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[a.jsx(e,{size:"xs",fallback:"XS"}),a.jsx(e,{size:"sm",fallback:"SM"}),a.jsx(e,{size:"md",fallback:"MD"}),a.jsx(e,{size:"lg",fallback:"LG"}),a.jsx(e,{size:"xl",fallback:"XL"})]})},i={render:()=>a.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[a.jsx(e,{src:"https://i.pravatar.cc/150?u=7",alt:"Circle",shape:"circle"}),a.jsx(e,{src:"https://i.pravatar.cc/150?u=8",alt:"Rounded",shape:"rounded"}),a.jsx(e,{src:"https://i.pravatar.cc/150?u=9",alt:"Square",shape:"square"})]})},p={args:{fallback:"AB",color:"#7c3aed"}},u={args:{src:"https://i.pravatar.cc/150?u=10",alt:"User",status:"busy",size:"lg"}},d={args:{src:"https://invalid.url/image.jpg",fallback:"JD"}},m={args:{}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://i.pravatar.cc/150?u=1",
    alt: "User avatar"
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    fallback: "JD"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    icon: "👤"
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://i.pravatar.cc/150?u=2",
    alt: "Online user",
    status: "online"
  }
}`,...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 24,
    alignItems: "center"
  }}>
      <Avatar src="https://i.pravatar.cc/150?u=3" alt="Online" status="online" />
      <Avatar src="https://i.pravatar.cc/150?u=4" alt="Offline" status="offline" />
      <Avatar src="https://i.pravatar.cc/150?u=5" alt="Away" status="away" />
      <Avatar src="https://i.pravatar.cc/150?u=6" alt="Busy" status="busy" />
    </div>
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 16,
    alignItems: "center"
  }}>
      <Avatar size="xs" fallback="XS" />
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
      <Avatar size="xl" fallback="XL" />
    </div>
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 24,
    alignItems: "center"
  }}>
      <Avatar src="https://i.pravatar.cc/150?u=7" alt="Circle" shape="circle" />
      <Avatar src="https://i.pravatar.cc/150?u=8" alt="Rounded" shape="rounded" />
      <Avatar src="https://i.pravatar.cc/150?u=9" alt="Square" shape="square" />
    </div>
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    fallback: "AB",
    color: "#7c3aed"
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://i.pravatar.cc/150?u=10",
    alt: "User",
    status: "busy",
    size: "lg"
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://invalid.url/image.jpg",
    fallback: "JD"
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...m.parameters?.docs?.source}}};const la=["Image","Initials","Icon","WithStatus","StatusVariants","Sizes","Shapes","CustomColor","WithImageAndStatus","ImageErrorFallback","Empty"];export{p as CustomColor,m as Empty,n as Icon,r as Image,d as ImageErrorFallback,t as Initials,i as Shapes,l as Sizes,o as StatusVariants,u as WithImageAndStatus,c as WithStatus,la as __namedExportsOrder,oa as default};
