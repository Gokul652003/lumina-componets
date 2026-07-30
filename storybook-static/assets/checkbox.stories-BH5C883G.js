import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as w,r as t}from"./iframe-BlJgP5YJ.js";import{c as M}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const V="_checkboxWrapper_xe9p1_1",O="_disabled_xe9p1_7",U="_checkboxInput_xe9p1_12",B="_checkboxControl_xe9p1_23",A="_checkIcon_xe9p1_37",F="_indeterminateIcon_xe9p1_38",G="_checked_xe9p1_83",H="_error_xe9p1_87",J="_label_xe9p1_95",K="_sm_xe9p1_106",Q="_md_xe9p1_118",X="_lg_xe9p1_130",r={checkboxWrapper:V,disabled:O,checkboxInput:U,checkboxControl:B,checkIcon:A,indeterminateIcon:F,checked:G,error:H,label:J,sm:K,md:Q,lg:X},Y=M(r.checkboxWrapper,{variants:{size:{sm:r.sm,md:r.md,lg:r.lg}},defaultVariants:{size:"md"}}),a=w.forwardRef(({label:f,size:v="md",error:D,color:g,indeterminate:n,disabled:_,checked:x,defaultChecked:j,onChange:y,className:S,style:z,...E},c)=>{const C=t.useRef(null),[N,R]=t.useState(!!j),o=x!==void 0,I=o?x:N,L=t.useCallback(s=>{o||R(s.target.checked),y?.(s)},[o,y]);t.useEffect(()=>{C.current&&(C.current.indeterminate=!!n)},[n]);const T=t.useCallback(s=>{C.current=s,typeof c=="function"?c(s):c&&(c.current=s)},[c]),$=g?{"--checkbox-accent":g}:{},q=`${Y({size:v})} ${_?r.disabled:""} ${S||""}`,W=`${r.checkboxControl} ${D?r.error:""} ${I||n?r.checked:""}`;return e.jsxs("label",{className:q,style:z,children:[e.jsx("input",{ref:T,type:"checkbox",className:r.checkboxInput,checked:o?x:void 0,defaultChecked:o?void 0:j,onChange:L,disabled:_,"aria-checked":n?"mixed":I,...E}),e.jsxs("span",{className:W,style:$,children:[e.jsx("span",{className:r.checkIcon,children:e.jsx("svg",{viewBox:"0 0 12 12",fill:"none",children:e.jsx("path",{d:"M2 6.5L5 9.5L10 3",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),e.jsx("span",{className:r.indeterminateIcon})]}),f&&e.jsx("span",{className:r.label,children:f})]})});a.displayName="Checkbox";a.__docgenInfo={description:"",methods:[],displayName:"Checkbox",props:{label:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:""},color:{required:!1,tsType:{name:"string"},description:""},indeterminate:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const ae={title:"Components/Checkbox",component:a,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},color:{control:"color"},disabled:{control:"boolean"},error:{control:"boolean"},indeterminate:{control:"boolean"},checked:{control:"boolean"},label:{control:"text"}},args:{label:"Checkbox"}},l={args:{label:"Unchecked"}},d={args:{label:"Checked",defaultChecked:!0}},i={args:{label:"Indeterminate",indeterminate:!0}},m={args:{label:"Disabled",disabled:!0}},u={args:{label:"Disabled checked",disabled:!0,defaultChecked:!0}},p={args:{label:"Error state",error:!0}},b={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(a,{label:"Small",size:"sm",defaultChecked:!0}),e.jsx(a,{label:"Medium",size:"md",defaultChecked:!0}),e.jsx(a,{label:"Large",size:"lg",defaultChecked:!0})]})},h={args:{label:"Purple",color:"#7c3aed",defaultChecked:!0}},k={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx(a,{label:"Default"}),e.jsx(a,{label:"Checked",defaultChecked:!0}),e.jsx(a,{label:"Indeterminate",indeterminate:!0}),e.jsx(a,{label:"Disabled",disabled:!0}),e.jsx(a,{label:"Error",error:!0})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Unchecked"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Checked",
    defaultChecked: true
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Indeterminate",
    indeterminate: true
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Disabled",
    disabled: true
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Disabled checked",
    disabled: true,
    defaultChecked: true
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Error state",
    error: true
  }
}`,...p.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 12
  }}>
      <Checkbox label="Small" size="sm" defaultChecked />
      <Checkbox label="Medium" size="md" defaultChecked />
      <Checkbox label="Large" size="lg" defaultChecked />
    </div>
}`,...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Purple",
    color: "#7c3aed",
    defaultChecked: true
  }
}`,...h.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 8
  }}>
      <Checkbox label="Default" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Error" error />
    </div>
}`,...k.parameters?.docs?.source}}};const se=["Default","Checked","Indeterminate","Disabled","DisabledChecked","Error","Sizes","CustomColor","States"];export{d as Checked,h as CustomColor,l as Default,m as Disabled,u as DisabledChecked,p as Error,i as Indeterminate,b as Sizes,k as States,se as __namedExportsOrder,ae as default};
