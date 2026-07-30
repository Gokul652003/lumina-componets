import{j as e}from"./jsx-runtime-u17CrQMm.js";import"./iframe-BlJgP5YJ.js";import{c as T}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const V="_badge_182b8_1",W="_rounded_182b8_9",N="_square_182b8_12",$="_outline_182b8_15",O="_removeBtn_182b8_20",M="_dot_182b8_37",E="_primary_182b8_45",F="_secondary_182b8_50",L="_success_182b8_55",k="_warning_182b8_60",A="_danger_182b8_65",G="_info_182b8_70",H="_sm_182b8_76",J="_md_182b8_91",K="_lg_182b8_106",r={badge:V,rounded:W,square:N,outline:$,removeBtn:O,dot:M,primary:E,secondary:F,success:L,warning:k,danger:A,info:G,sm:H,md:J,lg:K},I=T(r.badge,{variants:{variant:{primary:r.primary,secondary:r.secondary,success:r.success,warning:r.warning,danger:r.danger,info:r.info},size:{sm:r.sm,md:r.md,lg:r.lg},shape:{rounded:r.rounded,square:r.square},outline:{true:r.outline}},defaultVariants:{variant:"primary",size:"md",shape:"rounded"}}),a=({children:_,variant:S="primary",size:b="md",shape:x="rounded",outline:B=!1,dot:R,removable:C,onRemove:D,max:h,color:q,className:j,style:z})=>{const w=q?{...z,color:q}:{...z},P=h&&typeof _=="number"&&_>h?`${h}+`:_;return R?e.jsx("span",{className:`${I({variant:S,size:b,shape:x,outline:B})} ${r.dot} ${j||""}`,style:w}):e.jsxs("span",{className:`${I({variant:S,size:b,shape:x,outline:B})} ${j||""}`,style:w,children:[P,C&&e.jsx("button",{type:"button",className:r.removeBtn,onClick:D,tabIndex:-1,children:"✕"})]})};a.displayName="Badge";a.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},dot:{required:!1,tsType:{name:"boolean"},description:""},removable:{required:!1,tsType:{name:"boolean"},description:""},onRemove:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},max:{required:!1,tsType:{name:"number"},description:""},color:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},variant:{defaultValue:{value:'"primary"',computed:!1},required:!1},size:{defaultValue:{value:'"md"',computed:!1},required:!1},shape:{defaultValue:{value:'"rounded"',computed:!1},required:!1},outline:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["VariantProps"]};const Z={title:"Components/Badge",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","success","warning","danger","info"]},size:{control:"select",options:["sm","md","lg"]},shape:{control:"select",options:["rounded","square"]},outline:{control:"boolean"},dot:{control:"boolean"},removable:{control:"boolean"},color:{control:"color"},max:{control:"number"}},args:{children:"Badge"}},n={args:{variant:"primary",children:"Primary"}},s={args:{variant:"secondary",children:"Secondary"}},o={args:{variant:"success",children:"Success"}},t={args:{variant:"warning",children:"Warning"}},i={args:{variant:"danger",children:"Danger"}},c={args:{variant:"info",children:"Info"}},d={render:()=>e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[e.jsx(a,{size:"sm",children:"Small"}),e.jsx(a,{size:"md",children:"Medium"}),e.jsx(a,{size:"lg",children:"Large"})]})},l={args:{variant:"primary",outline:!0,children:"Outline"}},m={args:{variant:"secondary",shape:"square",children:"Square"}},u={args:{dot:!0}},g={render:()=>e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[e.jsx(a,{dot:!0,size:"sm",variant:"danger"}),e.jsx(a,{dot:!0,size:"md",variant:"danger"}),e.jsx(a,{dot:!0,size:"lg",variant:"danger"})]})},p={args:{variant:"primary",removable:!0,children:"Filter"}},y={args:{variant:"danger",children:150,max:99}},v={args:{variant:"primary",color:"#7c3aed",children:"Custom"}},f={render:()=>e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[e.jsx(a,{variant:"primary",children:"Primary"}),e.jsx(a,{variant:"secondary",children:"Secondary"}),e.jsx(a,{variant:"success",children:"Success"}),e.jsx(a,{variant:"warning",children:"Warning"}),e.jsx(a,{variant:"danger",children:"Danger"}),e.jsx(a,{variant:"info",children:"Info"})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    children: "Primary"
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    children: "Secondary"
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success",
    children: "Success"
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning",
    children: "Warning"
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger",
    children: "Danger"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    children: "Info"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    alignItems: "center"
  }}>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    outline: true,
    children: "Outline"
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    shape: "square",
    children: "Square"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    dot: true
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    alignItems: "center"
  }}>
      <Badge dot size="sm" variant="danger" />
      <Badge dot size="md" variant="danger" />
      <Badge dot size="lg" variant="danger" />
    </div>
}`,...g.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    removable: true,
    children: "Filter"
  }
}`,...p.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger",
    children: 150,
    max: 99
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    color: "#7c3aed",
    children: "Custom"
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    alignItems: "center"
  }}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
    </div>
}`,...f.parameters?.docs?.source}}};const ee=["Primary","Secondary","Success","Warning","Danger","Info","Sizes","Outline","Square","Dot","DotSizes","Removable","WithMax","CustomColor","VariantsRow"];export{v as CustomColor,i as Danger,u as Dot,g as DotSizes,c as Info,l as Outline,n as Primary,p as Removable,s as Secondary,d as Sizes,m as Square,o as Success,f as VariantsRow,t as Warning,y as WithMax,ee as __namedExportsOrder,Z as default};
