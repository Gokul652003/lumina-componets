import{j as f}from"./jsx-runtime-u17CrQMm.js";import{R as h}from"./iframe-BlJgP5YJ.js";import{c as j}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const C="_button_xpojv_1",z="_rounded_xpojv_11",R="_small_xpojv_20",B="_medium_xpojv_25",k="_large_xpojv_30",D="_primary_xpojv_36",N="_secondary_xpojv_48",O="_outline_xpojv_61",P="_ghost_xpojv_73",T="_danger_xpojv_84",r={button:C,rounded:z,small:R,medium:B,large:k,primary:D,secondary:N,outline:O,ghost:P,danger:T},V=j(r.button,{variants:{variant:{primary:r.primary,secondary:r.secondary,outline:r.outline,ghost:r.ghost,danger:r.danger},size:{small:r.small,medium:r.medium,large:r.large}},defaultVariants:{variant:"primary",size:"medium"}}),g=h.forwardRef(({variant:a,size:y,color:e,rounded:_,className:v,style:b,...x},S)=>{const o={...b};return e&&(a==="primary"||a==="danger"?o.backgroundColor=e:a==="outline"||a==="ghost"?(o.color=e,o.borderColor=e):a==="secondary"&&(o.backgroundColor=e)),f.jsx("button",{ref:S,className:`${V({variant:a,size:y})} ${_?r.rounded:""} ${v||""}`,style:o,...x})});g.displayName="Button";g.__docgenInfo={description:"",methods:[],displayName:"Button",props:{color:{required:!1,tsType:{name:"string"},description:""},rounded:{required:!1,tsType:{name:"boolean"},description:""}},composes:["VariantProps"]};const L={title:"Components/Button",component:g,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","outline","ghost","danger"]},size:{control:"select",options:["small","medium","large"]},color:{control:"color"},rounded:{control:"boolean"},disabled:{control:"boolean"}},args:{children:"Button",onClick:()=>alert("clicked")}},s={args:{variant:"primary"}},n={args:{variant:"secondary"}},t={args:{variant:"outline"}},c={args:{variant:"ghost"}},i={args:{variant:"danger"}},d={args:{variant:"primary",size:"small"}},m={args:{variant:"primary",size:"large"}},p={args:{variant:"primary",rounded:!0}},l={args:{variant:"primary",color:"#7c3aed"}},u={args:{variant:"primary",disabled:!0}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary"
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost"
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger"
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    size: "small"
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    size: "large"
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    rounded: true
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    color: "#7c3aed"
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    disabled: true
  }
}`,...u.parameters?.docs?.source}}};const w=["Primary","Secondary","Outline","Ghost","Danger","Small","Large","Rounded","CustomColor","Disabled"];export{l as CustomColor,i as Danger,u as Disabled,c as Ghost,m as Large,t as Outline,s as Primary,p as Rounded,n as Secondary,d as Small,w as __namedExportsOrder,L as default};
