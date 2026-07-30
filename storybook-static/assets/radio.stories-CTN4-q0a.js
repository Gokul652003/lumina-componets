import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as F,r as l}from"./iframe-BlJgP5YJ.js";import{c as M}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const A="_radioWrapper_blwyg_1",B="_disabled_blwyg_7",H="_radioInput_blwyg_12",J="_radioControl_blwyg_23",K="_label_blwyg_62",Q="_error_blwyg_72",U="_sm_blwyg_83",X="_md_blwyg_95",Y="_lg_blwyg_107",Z="_radioGroup_blwyg_120",ee="_horizontal_blwyg_128",ae="_groupLabel_blwyg_134",r={radioWrapper:A,disabled:B,radioInput:H,radioControl:J,label:K,error:Q,sm:U,md:X,lg:Y,radioGroup:Z,horizontal:ee,groupLabel:ae},L=l.createContext({}),re=M(r.radioWrapper,{variants:{size:{sm:r.sm,md:r.md,lg:r.lg}},defaultVariants:{size:"md"}}),a=F.forwardRef(({value:s,label:d,disabled:k,size:p,error:O,color:c,checked:u,defaultChecked:T,className:q,style:w,onChange:m},V)=>{const o=l.useContext(L),D=u??(o.value!==void 0?o.value===s:void 0),[N,E]=l.useState(!!T),n=D??N,t=k??o.disabled,W=p??o.size,I=O??o.error,b=m??o.onChange,g=l.useCallback(()=>{t||(u===void 0&&o.value===void 0&&E(!0),b?.(s))},[t,u,o.value,b,s]),$=c?{"--radio-accent":c,"--radio-hover":c}:{},P=`${re({size:W})} ${t?r.disabled:""} ${q||""}`;return e.jsxs("label",{className:P,style:w,children:[e.jsx("input",{ref:V,type:"radio",className:r.radioInput,name:o.name,value:s,checked:n,disabled:t,onChange:g,"aria-checked":n}),e.jsx("span",{className:`${r.radioControl} ${I?r.error:""}`,style:$}),d&&e.jsx("span",{className:r.label,children:d})]})});a.displayName="Radio";const i=({name:s,value:d,defaultValue:k,label:p,disabled:O,size:c="md",error:u,direction:T="vertical",className:q,style:w,onChange:m,children:V})=>{const o=l.useId(),D=s||o,[N,E]=l.useState(k??""),n=d!==void 0,t=n?d:N,W=l.useCallback(g=>{n||E(g),m?.(g)},[n,m]),I={name:D,value:t,disabled:O,size:c,error:u,onChange:W},b=`${r.radioGroup} ${T==="horizontal"?r.horizontal:""} ${q||""}`;return e.jsxs("fieldset",{className:b,style:w,children:[p&&e.jsx("legend",{className:r.groupLabel,children:p}),e.jsx(L.Provider,{value:I,children:V})]})};i.displayName="RadioGroup";a.__docgenInfo={description:"",methods:[],displayName:"Radio",props:{value:{required:!0,tsType:{name:"string"},description:""},label:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},checked:{required:!1,tsType:{name:"boolean"},description:""},defaultChecked:{required:!1,tsType:{name:"boolean"},description:""},error:{required:!1,tsType:{name:"boolean"},description:""},color:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""}},composes:["VariantProps"]};i.__docgenInfo={description:"",methods:[],displayName:"RadioGroup",props:{name:{required:!1,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},label:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:""},direction:{required:!1,tsType:{name:"union",raw:'"horizontal" | "vertical"',elements:[{name:"literal",value:'"horizontal"'},{name:"literal",value:'"vertical"'}]},description:"",defaultValue:{value:'"vertical"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};const te={title:"Components/Radio",component:a,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},color:{control:"color"},disabled:{control:"boolean"},error:{control:"boolean"},label:{control:"text"}},args:{value:"option1",label:"Option 1"}},v={args:{value:"option1",label:"Option 1"}},f={args:{value:"option1",label:"Option 1",defaultChecked:!0}},h={args:{value:"option1",label:"Option 1",disabled:!0}},y={args:{value:"option1",label:"Option 1",disabled:!0,defaultChecked:!0}},R={args:{value:"option1",label:"Option 1",error:!0}},C={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsx(a,{value:"sm",label:"Small",size:"sm",defaultChecked:!0}),e.jsx(a,{value:"md",label:"Medium",size:"md",defaultChecked:!0}),e.jsx(a,{value:"lg",label:"Large",size:"lg",defaultChecked:!0})]})},x={args:{value:"custom",label:"Purple radio",color:"#7c3aed",defaultChecked:!0}},_={render:()=>e.jsxs(i,{name:"vertical-group",label:"Select a fruit",defaultValue:"apple",children:[e.jsx(a,{value:"apple",label:"Apple"}),e.jsx(a,{value:"banana",label:"Banana"}),e.jsx(a,{value:"orange",label:"Orange"})]})},S={render:()=>e.jsxs(i,{name:"horizontal-group",label:"Select a size",direction:"horizontal",defaultValue:"md",children:[e.jsx(a,{value:"sm",label:"Small"}),e.jsx(a,{value:"md",label:"Medium"}),e.jsx(a,{value:"lg",label:"Large"})]})},j={render:()=>e.jsxs(i,{name:"disabled-group",label:"Disabled group",disabled:!0,defaultValue:"option1",children:[e.jsx(a,{value:"option1",label:"Option 1"}),e.jsx(a,{value:"option2",label:"Option 2"}),e.jsx(a,{value:"option3",label:"Option 3"})]})},z={render:()=>e.jsxs(i,{name:"error-group",label:"Select a option",error:!0,children:[e.jsx(a,{value:"option1",label:"Option 1"}),e.jsx(a,{value:"option2",label:"Option 2"})]})},G={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("span",{style:{fontWeight:600,fontSize:16},children:"Favorite color"}),e.jsx(a,{value:"red",label:"Red",color:"#EF4444"}),e.jsx(a,{value:"green",label:"Green",color:"#22C55E"}),e.jsx(a,{value:"purple",label:"Purple",color:"#7c3aed"})]})};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    value: "option1",
    label: "Option 1"
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: "option1",
    label: "Option 1",
    defaultChecked: true
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    value: "option1",
    label: "Option 1",
    disabled: true
  }
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    value: "option1",
    label: "Option 1",
    disabled: true,
    defaultChecked: true
  }
}`,...y.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    value: "option1",
    label: "Option 1",
    error: true
  }
}`,...R.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <Radio value="sm" label="Small" size="sm" defaultChecked />
      <Radio value="md" label="Medium" size="md" defaultChecked />
      <Radio value="lg" label="Large" size="lg" defaultChecked />
    </div>
}`,...C.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    value: "custom",
    label: "Purple radio",
    color: "#7c3aed",
    defaultChecked: true
  }
}`,...x.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup name="vertical-group" label="Select a fruit" defaultValue="apple">
      <Radio value="apple" label="Apple" />
      <Radio value="banana" label="Banana" />
      <Radio value="orange" label="Orange" />
    </RadioGroup>
}`,..._.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup name="horizontal-group" label="Select a size" direction="horizontal" defaultValue="md">
      <Radio value="sm" label="Small" />
      <Radio value="md" label="Medium" />
      <Radio value="lg" label="Large" />
    </RadioGroup>
}`,...S.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup name="disabled-group" label="Disabled group" disabled defaultValue="option1">
      <Radio value="option1" label="Option 1" />
      <Radio value="option2" label="Option 2" />
      <Radio value="option3" label="Option 3" />
    </RadioGroup>
}`,...j.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup name="error-group" label="Select a option" error>
      <Radio value="option1" label="Option 1" />
      <Radio value="option2" label="Option 2" />
    </RadioGroup>
}`,...z.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 8
  }}>
      <span style={{
      fontWeight: 600,
      fontSize: 16
    }}>Favorite color</span>
      <Radio value="red" label="Red" color="#EF4444" />
      <Radio value="green" label="Green" color="#22C55E" />
      <Radio value="purple" label="Purple" color="#7c3aed" />
    </div>
}`,...G.parameters?.docs?.source}}};const ie=["Default","Checked","Disabled","DisabledChecked","WithError","Sizes","CustomColor","RadioGroupVertical","RadioGroupHorizontal","RadioGroupDisabled","RadioGroupWithError","RadioGroupCustomColor"];export{f as Checked,x as CustomColor,v as Default,h as Disabled,y as DisabledChecked,G as RadioGroupCustomColor,j as RadioGroupDisabled,S as RadioGroupHorizontal,_ as RadioGroupVertical,z as RadioGroupWithError,C as Sizes,R as WithError,ie as __namedExportsOrder,te as default};
