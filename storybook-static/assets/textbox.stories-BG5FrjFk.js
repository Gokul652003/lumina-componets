import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as A,r as w}from"./iframe-BlJgP5YJ.js";import{c as H}from"./index-DutoEiXV.js";import{s as a}from"./textbox.module-5QjB9FnN.js";import"./preload-helper-PPVm8Dsz.js";const J=H(a.inputContainer,{variants:{variant:{outlined:a.outlined,filled:a.filled,flushed:a.flushed}},defaultVariants:{variant:"outlined"}}),Y=(n,c,t)=>{const[j,C]=w.useState(c??""),r=n!==void 0,s=r?n:j,i=w.useCallback(o=>{r||C(o.target.value),t?.(o)},[r,t]);return[s,i]},l=A.forwardRef(({label:n,helperText:c,error:t,size:j="md",variant:C="outlined",leftIcon:r,rightIcon:s,onLeftIconClick:i,onRightIconClick:o,clearable:E,className:F,style:B,containerClassName:D,containerStyle:V,disabled:N,value:$,defaultValue:L,onChange:q,...z},P)=>{const[R,k]=Y($,L,q),O=()=>{k({target:{value:""},currentTarget:{value:""}})},M=a[j]||a.md,U=`${a.wrapper} ${M} ${N?a.disabled:""}`,_=`${a.input} ${t?a.error:""} ${r?a.hasLeftIcon:""} ${s||E?a.hasRightIcon:""} ${F||""}`,W=E&&R&&!N;return e.jsxs("div",{className:`${U} ${D||""}`,style:V,children:[n&&e.jsx("label",{className:a.label,children:n}),e.jsxs("div",{className:J({variant:C}),style:B,children:[r&&(i?e.jsx("button",{type:"button",className:`${a.leftIcon} ${a.clickable}`,onClick:i,tabIndex:-1,children:r}):e.jsx("span",{className:a.leftIcon,children:r})),e.jsx("input",{ref:P,className:_,value:R,onChange:k,disabled:N,...z}),W&&e.jsx("button",{type:"button",className:a.actionBtn,onClick:O,tabIndex:-1,children:"✕"}),s&&!W&&(o?e.jsx("button",{type:"button",className:`${a.rightIcon} ${a.clickable}`,onClick:o,tabIndex:-1,children:s}):e.jsx("span",{className:a.rightIcon,children:s}))]}),t&&e.jsx("span",{className:a.errorText,children:t}),c&&!t&&e.jsx("span",{className:a.helper,children:c})]})});l.displayName="TextBox";l.__docgenInfo={description:"",methods:[],displayName:"TextBox",props:{label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"outlined" | "filled" | "flushed"',elements:[{name:"literal",value:'"outlined"'},{name:"literal",value:'"filled"'},{name:"literal",value:'"flushed"'}]},description:"",defaultValue:{value:'"outlined"',computed:!1}},leftIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},rightIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},onLeftIconClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onRightIconClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},clearable:{required:!1,tsType:{name:"boolean"},description:""},containerClassName:{required:!1,tsType:{name:"string"},description:""},containerStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}},composes:["Omit"]};const ae={title:"Components/TextBox",component:l,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},variant:{control:"select",options:["outlined","filled","flushed"]},type:{control:"select",options:["text","email","password","number","tel","url"]},placeholder:{control:"text"},label:{control:"text"},helperText:{control:"text"},error:{control:"text"},disabled:{control:"boolean"},clearable:{control:"boolean"}},args:{placeholder:"Enter text..."}},d={args:{placeholder:"Enter your name"}},p={args:{label:"Full Name",placeholder:"Enter your full name"}},u={args:{label:"Email",placeholder:"you@example.com",helperText:"We'll never share your email."}},m={args:{label:"Email",placeholder:"you@example.com",value:"invalid",error:"Please enter a valid email address."}},h={args:{label:"Username",value:"johndoe",disabled:!0}},x={args:{label:"Search",placeholder:"Search...",leftIcon:"🔍"}},g={args:{label:"Phone",placeholder:"+1 (555) 000-0000",rightIcon:"📞"}},f={args:{label:"Search",placeholder:"Search...",leftIcon:"🔍",onLeftIconClick:()=>alert("Search clicked")}},b={args:{label:"Date",placeholder:"Pick a date",rightIcon:"📅",onRightIconClick:()=>alert("Calendar clicked")}},y={args:{label:"Search",placeholder:"Type to search...",defaultValue:"something",clearable:!0}},v={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,maxWidth:400},children:[e.jsx(l,{label:"Outlined",variant:"outlined",placeholder:"Outlined variant"}),e.jsx(l,{label:"Filled",variant:"filled",placeholder:"Filled variant"}),e.jsx(l,{label:"Flushed",variant:"flushed",placeholder:"Flushed variant"})]})},S={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,maxWidth:400},children:[e.jsx(l,{label:"Small",size:"sm",placeholder:"Small input"}),e.jsx(l,{label:"Medium",size:"md",placeholder:"Medium input"}),e.jsx(l,{label:"Large",size:"lg",placeholder:"Large input"})]})},T={render:()=>e.jsx("div",{style:{maxWidth:400},children:e.jsx(l,{label:"Full Name",placeholder:"Enter your full name",helperText:"Use your real name.",clearable:!0,leftIcon:"👤",defaultValue:"John Doe"})})},I={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16,maxWidth:400},children:[e.jsx(l,{label:"Name",placeholder:"Your name",leftIcon:"👤"}),e.jsx(l,{label:"Email",type:"email",placeholder:"you@example.com",leftIcon:"📧"}),e.jsx(l,{label:"Password",type:"password",placeholder:"Enter password"})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Enter your name"
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Full Name",
    placeholder: "Enter your full name"
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Email",
    placeholder: "you@example.com",
    helperText: "We'll never share your email."
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Email",
    placeholder: "you@example.com",
    value: "invalid",
    error: "Please enter a valid email address."
  }
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Username",
    value: "johndoe",
    disabled: true
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Search",
    placeholder: "Search...",
    leftIcon: "🔍"
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Phone",
    placeholder: "+1 (555) 000-0000",
    rightIcon: "📞"
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Search",
    placeholder: "Search...",
    leftIcon: "🔍",
    onLeftIconClick: () => alert("Search clicked")
  }
}`,...f.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Date",
    placeholder: "Pick a date",
    rightIcon: "📅",
    onRightIconClick: () => alert("Calendar clicked")
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Search",
    placeholder: "Type to search...",
    defaultValue: "something",
    clearable: true
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 400
  }}>
      <TextBox label="Outlined" variant="outlined" placeholder="Outlined variant" />
      <TextBox label="Filled" variant="filled" placeholder="Filled variant" />
      <TextBox label="Flushed" variant="flushed" placeholder="Flushed variant" />
    </div>
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 400
  }}>
      <TextBox label="Small" size="sm" placeholder="Small input" />
      <TextBox label="Medium" size="md" placeholder="Medium input" />
      <TextBox label="Large" size="lg" placeholder="Large input" />
    </div>
}`,...S.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 400
  }}>
      <TextBox label="Full Name" placeholder="Enter your full name" helperText="Use your real name." clearable leftIcon="👤" defaultValue="John Doe" />
    </div>
}`,...T.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16,
    maxWidth: 400
  }}>
      <TextBox label="Name" placeholder="Your name" leftIcon="👤" />
      <TextBox label="Email" type="email" placeholder="you@example.com" leftIcon="📧" />
      <TextBox label="Password" type="password" placeholder="Enter password" />
    </div>
}`,...I.parameters?.docs?.source}}};const le=["Default","WithLabel","WithHelperText","WithError","Disabled","WithLeftIcon","WithRightIcon","ClickableLeftIcon","ClickableRightIcon","Clearable","Variants","Sizes","AllFeatures","FormExample"];export{T as AllFeatures,y as Clearable,f as ClickableLeftIcon,b as ClickableRightIcon,d as Default,h as Disabled,I as FormExample,S as Sizes,v as Variants,m as WithError,u as WithHelperText,p as WithLabel,x as WithLeftIcon,g as WithRightIcon,le as __namedExportsOrder,ae as default};
