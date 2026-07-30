import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as q,r as j}from"./iframe-BlJgP5YJ.js";import{c as F}from"./index-DutoEiXV.js";import{s as e}from"./textbox.module-5QjB9FnN.js";import"./preload-helper-PPVm8Dsz.js";const L=F(e.inputContainer,{variants:{variant:{outlined:e.outlined,filled:e.filled,flushed:e.flushed}},defaultVariants:{variant:"outlined"}}),O=(l,n,s)=>{const[f,b]=j.useState(n??""),t=l!==void 0,v=t?l:f,T=j.useCallback(o=>{t||b(o.target.value),s?.(o)},[t,s]);return[v,T]},r=q.forwardRef(({label:l,helperText:n,error:s,size:f="md",variant:b="outlined",className:t,style:v,containerClassName:T,containerStyle:o,disabled:y,value:W,defaultValue:N,onChange:w,showCharCount:z,maxLength:i,...E},$)=>{const[C,A]=O(W,N,w),D=e[f]||e.md,M=`${e.wrapper} ${D} ${y?e.disabled:""}`,V=`${e.input} ${e.textarea} ${s?e.error:""} ${t||""}`,S=C?.length||0;return a.jsxs("div",{className:`${M} ${T||""}`,style:o,children:[l&&a.jsx("label",{className:e.label,children:l}),a.jsx("div",{className:L({variant:b}),style:v,children:a.jsx("textarea",{ref:$,className:V,value:C,onChange:A,disabled:y,maxLength:i,...E})}),z&&i&&a.jsxs("span",{className:`${e.charCount} ${S>=i?e.charCountError:""}`,children:[S,"/",i]}),s&&a.jsx("span",{className:e.errorText,children:s}),n&&!s&&a.jsx("span",{className:e.helper,children:n})]})});r.displayName="TextArea";r.__docgenInfo={description:"",methods:[],displayName:"TextArea",props:{label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"outlined" | "filled" | "flushed"',elements:[{name:"literal",value:'"outlined"'},{name:"literal",value:'"filled"'},{name:"literal",value:'"flushed"'}]},description:"",defaultValue:{value:'"outlined"',computed:!1}},containerClassName:{required:!1,tsType:{name:"string"},description:""},containerStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},showCharCount:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const k={title:"Components/TextArea",component:r,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},variant:{control:"select",options:["outlined","filled","flushed"]},placeholder:{control:"text"},label:{control:"text"},helperText:{control:"text"},error:{control:"text"},disabled:{control:"boolean"},showCharCount:{control:"boolean"}},args:{placeholder:"Enter text...",rows:4}},d={args:{placeholder:"Write something..."}},c={args:{label:"Bio",placeholder:"Tell us about yourself..."}},u={args:{label:"Description",placeholder:"Enter description",helperText:"Brief description of the item."}},p={args:{label:"Message",placeholder:"Enter message",value:"Short",error:"Message must be at least 10 characters."}},m={args:{label:"Notes",value:"This is a disabled textarea.",disabled:!0}},h={args:{label:"Message",placeholder:"Write your message...",maxLength:200,showCharCount:!0}},x={render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,maxWidth:400},children:[a.jsx(r,{label:"Outlined",variant:"outlined",placeholder:"Outlined variant"}),a.jsx(r,{label:"Filled",variant:"filled",placeholder:"Filled variant"}),a.jsx(r,{label:"Flushed",variant:"flushed",placeholder:"Flushed variant"})]})},g={render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,maxWidth:400},children:[a.jsx(r,{label:"Small",size:"sm",placeholder:"Small textarea"}),a.jsx(r,{label:"Medium",size:"md",placeholder:"Medium textarea"}),a.jsx(r,{label:"Large",size:"lg",placeholder:"Large textarea"})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Write something..."
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Bio",
    placeholder: "Tell us about yourself..."
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Description",
    placeholder: "Enter description",
    helperText: "Brief description of the item."
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Message",
    placeholder: "Enter message",
    value: "Short",
    error: "Message must be at least 10 characters."
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Notes",
    value: "This is a disabled textarea.",
    disabled: true
  }
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Message",
    placeholder: "Write your message...",
    maxLength: 200,
    showCharCount: true
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 400
  }}>
      <TextArea label="Outlined" variant="outlined" placeholder="Outlined variant" />
      <TextArea label="Filled" variant="filled" placeholder="Filled variant" />
      <TextArea label="Flushed" variant="flushed" placeholder="Flushed variant" />
    </div>
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 400
  }}>
      <TextArea label="Small" size="sm" placeholder="Small textarea" />
      <TextArea label="Medium" size="md" placeholder="Medium textarea" />
      <TextArea label="Large" size="lg" placeholder="Large textarea" />
    </div>
}`,...g.parameters?.docs?.source}}};const G=["Default","WithLabel","WithHelperText","WithError","Disabled","WithCharCount","Variants","Sizes"];export{d as Default,m as Disabled,g as Sizes,x as Variants,h as WithCharCount,p as WithError,u as WithHelperText,c as WithLabel,G as __namedExportsOrder,k as default};
