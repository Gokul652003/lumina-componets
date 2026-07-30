import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as $,r as f}from"./iframe-BlJgP5YJ.js";import{c as q}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const A="_wrapper_yf8yl_1",R="_disabled_yf8yl_7",V="_input_yf8yl_12",W="_track_yf8yl_23",B="_error_yf8yl_43",F="_thumb_yf8yl_47",I="_label_yf8yl_61",O="_labelLeft_yf8yl_71",P="_sm_yf8yl_76",U="_md_yf8yl_92",G="_lg_yf8yl_108",e={wrapper:A,disabled:R,input:V,track:W,error:B,thumb:F,label:I,labelLeft:O,sm:P,md:U,lg:G},H=q(e.wrapper,{variants:{size:{sm:e.sm,md:e.md,lg:e.lg}},defaultVariants:{size:"md"}}),r=$.forwardRef(({label:l,size:g="md",error:b,color:s,labelPosition:x="right",disabled:h,checked:y,defaultChecked:k,onChange:_,className:v,style:S,...T},j)=>{const[z,D]=f.useState(!!k),t=y!==void 0,L=t?y:z,w=f.useCallback(C=>{t||D(C.target.checked),_?.(C)},[t,_]),N=s?{"--toggle-accent":s,"--toggle-accent-hover":s}:{},E=`${H({size:g})} ${h?e.disabled:""} ${x==="left"?e.labelLeft:""} ${v||""}`,M=`${e.track} ${b?e.error:""}`;return a.jsxs("label",{className:E,style:S,children:[a.jsx("input",{ref:j,type:"checkbox",className:e.input,checked:L,defaultChecked:t?void 0:k,onChange:w,disabled:h,role:"switch",...T}),a.jsx("span",{className:M,style:N,children:a.jsx("span",{className:e.thumb})}),l&&a.jsx("span",{className:e.label,children:l})]})});r.displayName="Toggle";r.__docgenInfo={description:"",methods:[],displayName:"Toggle",props:{label:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:""},color:{required:!1,tsType:{name:"string"},description:""},labelPosition:{required:!1,tsType:{name:"union",raw:'"left" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"right"'}]},description:"",defaultValue:{value:'"right"',computed:!1}}},composes:["Omit"]};const Y={title:"Components/Toggle",component:r,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},label:{control:"text"},error:{control:"boolean"},disabled:{control:"boolean"},labelPosition:{control:"select",options:["left","right"]},checked:{control:"boolean"},color:{control:"color"}}},o={args:{label:"Airplane Mode"}},n={render:l=>{const[g,b]=f.useState(!1);return a.jsx(r,{...l,checked:g,onChange:s=>b(s.target.checked)})},args:{label:"Wi-Fi"}},c={render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsx(r,{label:"Small",size:"sm"}),a.jsx(r,{label:"Medium",size:"md",defaultChecked:!0}),a.jsx(r,{label:"Large",size:"lg"})]})},d={args:{label:"Notifications",labelPosition:"left",defaultChecked:!0}},i={args:{label:"Dark Mode",color:"#22C55E",defaultChecked:!0}},m={args:{label:"Accept terms",error:!0}},u={args:{label:"Disabled toggle",disabled:!0,defaultChecked:!0}},p={args:{label:"Disabled unchecked",disabled:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Airplane Mode"
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={e => setChecked(e.target.checked)} />;
  },
  args: {
    label: "Wi-Fi"
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <Toggle label="Small" size="sm" />
      <Toggle label="Medium" size="md" defaultChecked />
      <Toggle label="Large" size="lg" />
    </div>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Notifications",
    labelPosition: "left",
    defaultChecked: true
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Dark Mode",
    color: "#22C55E",
    defaultChecked: true
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Accept terms",
    error: true
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Disabled toggle",
    disabled: true,
    defaultChecked: true
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Disabled unchecked",
    disabled: true
  }
}`,...p.parameters?.docs?.source}}};const Z=["Basic","Controlled","Sizes","LabelLeft","WithColor","Error","Disabled","DisabledUnchecked"];export{o as Basic,n as Controlled,u as Disabled,p as DisabledUnchecked,m as Error,d as LabelLeft,c as Sizes,i as WithColor,Z as __namedExportsOrder,Y as default};
