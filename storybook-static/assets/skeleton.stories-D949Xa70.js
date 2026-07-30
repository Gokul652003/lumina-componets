import{j as e}from"./jsx-runtime-u17CrQMm.js";import"./iframe-BlJgP5YJ.js";import{c as S}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const k="_skeleton_inhm9_1",j="_text_inhm9_10",_="_circular_inhm9_14",b="_rectangular_inhm9_18",i={skeleton:k,text:j,circular:_,rectangular:b},v=S(i.skeleton,{variants:{variant:{text:i.text,circular:i.circular,rectangular:i.rectangular}},defaultVariants:{variant:"text"}}),t=({variant:m="text",width:r,height:n,className:x,style:w,count:u,gap:a})=>{const g={...r!==void 0?{"--skeleton-width":typeof r=="number"?`${r}px`:r}:{},...n!==void 0?{"--skeleton-height":typeof n=="number"?`${n}px`:n}:{},...w};if(u&&u>1){const y=a!==void 0?typeof a=="number"?`${a}px`:a:"8px";return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:y},"aria-hidden":"true",children:Array.from({length:u}).map((T,f)=>e.jsx("span",{className:`${v({variant:m})} ${x||""}`,style:g},f))})}return e.jsx("span",{className:`${v({variant:m})} ${x||""}`,style:g,"aria-hidden":"true"})};t.displayName="Skeleton";t.__docgenInfo={description:"",methods:[],displayName:"Skeleton",props:{width:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},count:{required:!1,tsType:{name:"number"},description:""},gap:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},variant:{defaultValue:{value:'"text"',computed:!1},required:!1}},composes:["VariantProps"]};const $={title:"Components/Skeleton",component:t,tags:["autodocs"],argTypes:{variant:{control:"select",options:["text","circular","rectangular"]},width:{control:"text"},height:{control:"text"},count:{control:"number"},gap:{control:"text"}}},s={args:{variant:"text",width:200,height:16}},o={args:{variant:"circular",width:48,height:48}},l={args:{variant:"rectangular",width:300,height:200}},c={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10,width:400},children:[e.jsx(t,{variant:"text",width:"60%",height:20}),e.jsx(t,{variant:"text",width:"100%",height:16}),e.jsx(t,{variant:"text",width:"100%",height:16}),e.jsx(t,{variant:"text",width:"80%",height:16})]})},d={render:()=>e.jsxs("div",{style:{border:"1px solid var(--color-slate-200)",borderRadius:8,padding:16,width:300},children:[e.jsx(t,{variant:"rectangular",width:"100%",height:180}),e.jsxs("div",{style:{marginTop:12,display:"flex",flexDirection:"column",gap:8},children:[e.jsx(t,{variant:"text",width:"75%",height:20}),e.jsx(t,{variant:"text",width:"100%",height:14}),e.jsx(t,{variant:"text",width:"60%",height:14})]})]})},h={render:()=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsx(t,{variant:"circular",width:40,height:40}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,flex:1},children:[e.jsx(t,{variant:"text",width:"40%",height:16}),e.jsx(t,{variant:"text",width:"70%",height:14})]})]})},p={args:{variant:"text",width:"100%",height:14,count:4,gap:8}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "text",
    width: 200,
    height: 16
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "circular",
    width: 48,
    height: 48
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "rectangular",
    width: 300,
    height: 200
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: 400
  }}>
      <Skeleton variant="text" width="60%" height={20} />
      <Skeleton variant="text" width="100%" height={16} />
      <Skeleton variant="text" width="100%" height={16} />
      <Skeleton variant="text" width="80%" height={16} />
    </div>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    border: "1px solid var(--color-slate-200)",
    borderRadius: 8,
    padding: 16,
    width: 300
  }}>
      <Skeleton variant="rectangular" width="100%" height={180} />
      <div style={{
      marginTop: 12,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }}>
        <Skeleton variant="text" width="75%" height={20} />
        <Skeleton variant="text" width="100%" height={14} />
        <Skeleton variant="text" width="60%" height={14} />
      </div>
    </div>
}`,...d.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    alignItems: "center",
    gap: 12
  }}>
      <Skeleton variant="circular" width={40} height={40} />
      <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 6,
      flex: 1
    }}>
        <Skeleton variant="text" width="40%" height={16} />
        <Skeleton variant="text" width="70%" height={14} />
      </div>
    </div>
}`,...h.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "text",
    width: "100%",
    height: 14,
    count: 4,
    gap: 8
  }
}`,...p.parameters?.docs?.source}}};const V=["Text","Circular","Rectangular","TextLines","Card","AvatarWithText","WithCount"];export{h as AvatarWithText,d as Card,o as Circular,l as Rectangular,s as Text,c as TextLines,p as WithCount,V as __namedExportsOrder,$ as default};
