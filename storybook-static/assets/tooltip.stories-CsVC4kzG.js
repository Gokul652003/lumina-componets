import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as x}from"./iframe-BlJgP5YJ.js";import{c as _}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const B="_wrapper_dl7im_1",S="_tooltip_dl7im_7",k="_top_dl7im_24",C="_visible_dl7im_29",H="_bottom_dl7im_33",N="_left_dl7im_42",E="_right_dl7im_51",q="_arrow_dl7im_61",t={wrapper:B,tooltip:S,top:k,visible:C,bottom:H,left:N,right:E,arrow:q},L=_(t.tooltip,{variants:{placement:{top:t.top,bottom:t.bottom,left:t.left,right:t.right}},defaultVariants:{placement:"top"}}),o=({content:v,children:y,placement:f="top",delay:T=300,color:m,className:R,style:j})=>{const[u,h]=x.useState(!1),r=x.useRef(null),b=()=>{r.current&&clearTimeout(r.current),r.current=setTimeout(()=>h(!0),T)},g=()=>{r.current&&clearTimeout(r.current),r.current=null,h(!1)},w=m?{"--tooltip-bg":m}:{};return e.jsxs("span",{className:`${t.wrapper} ${R||""}`,style:j,onMouseEnter:b,onMouseLeave:g,onFocus:b,onBlur:g,children:[y,e.jsxs("span",{className:`${L({placement:f})} ${u?t.visible:""}`,role:"tooltip",style:{...w,opacity:u?1:void 0},children:[v,e.jsx("span",{className:t.arrow})]})]})};o.displayName="Tooltip";o.__docgenInfo={description:"",methods:[],displayName:"Tooltip",props:{content:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},placement:{required:!1,tsType:{name:"union",raw:'"top" | "bottom" | "left" | "right"',elements:[{name:"literal",value:'"top"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'},{name:"literal",value:'"right"'}]},description:"",defaultValue:{value:'"top"',computed:!1}},delay:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"300",computed:!1}},color:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};const $={title:"Components/Tooltip",component:o,tags:["autodocs"],argTypes:{placement:{control:"select",options:["top","bottom","left","right"]},delay:{control:"number"},content:{control:"text"},color:{control:"color"}}},n={args:{content:"This is a tooltip",children:e.jsx("span",{style:{borderBottom:"1px dashed var(--color-slate-400)",cursor:"help"},children:"Hover me"})}},s={args:{content:"Tooltip on bottom",placement:"bottom",children:e.jsx("span",{style:{borderBottom:"1px dashed var(--color-slate-400)",cursor:"help"},children:"Hover me"})}},a={args:{content:"Tooltip on left",placement:"left",children:e.jsx("span",{style:{borderBottom:"1px dashed var(--color-slate-400)",cursor:"help"},children:"Hover me"})}},l={args:{content:"Tooltip on right",placement:"right",children:e.jsx("span",{style:{borderBottom:"1px dashed var(--color-slate-400)",cursor:"help"},children:"Hover me"})}},c={args:{content:"Appears after 1 second",delay:1e3,children:e.jsx("span",{style:{borderBottom:"1px dashed var(--color-slate-400)",cursor:"help"},children:"Slow tooltip"})}},p={args:{content:"Custom green tooltip",color:"#22C55E",children:e.jsx("span",{style:{borderBottom:"1px dashed var(--color-slate-400)",cursor:"help"},children:"Hover me"})}},i={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,padding:60},children:[e.jsx(o,{content:"Save changes",placement:"top",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Save"})}),e.jsx(o,{content:"Delete permanently",placement:"bottom",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Delete"})}),e.jsx(o,{content:"Edit item",placement:"right",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Edit"})})]})},d={render:()=>e.jsxs("div",{style:{display:"flex",gap:32,justifyContent:"center",padding:80},children:[e.jsx(o,{content:"Top tooltip",placement:"top",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Top"})}),e.jsx(o,{content:"Bottom tooltip",placement:"bottom",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Bottom"})}),e.jsx(o,{content:"Left tooltip",placement:"left",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Left"})}),e.jsx(o,{content:"Right tooltip",placement:"right",children:e.jsx("button",{style:{padding:"8px 16px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"var(--color-white)",cursor:"pointer"},children:"Right"})})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    content: "This is a tooltip",
    children: <span style={{
      borderBottom: "1px dashed var(--color-slate-400)",
      cursor: "help"
    }}>Hover me</span>
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    content: "Tooltip on bottom",
    placement: "bottom",
    children: <span style={{
      borderBottom: "1px dashed var(--color-slate-400)",
      cursor: "help"
    }}>Hover me</span>
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    content: "Tooltip on left",
    placement: "left",
    children: <span style={{
      borderBottom: "1px dashed var(--color-slate-400)",
      cursor: "help"
    }}>Hover me</span>
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    content: "Tooltip on right",
    placement: "right",
    children: <span style={{
      borderBottom: "1px dashed var(--color-slate-400)",
      cursor: "help"
    }}>Hover me</span>
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    content: "Appears after 1 second",
    delay: 1000,
    children: <span style={{
      borderBottom: "1px dashed var(--color-slate-400)",
      cursor: "help"
    }}>Slow tooltip</span>
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    content: "Custom green tooltip",
    color: "#22C55E",
    children: <span style={{
      borderBottom: "1px dashed var(--color-slate-400)",
      cursor: "help"
    }}>Hover me</span>
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 16,
    padding: 60
  }}>
      <Tooltip content="Save changes" placement="top">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Save</button>
      </Tooltip>
      <Tooltip content="Delete permanently" placement="bottom">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Delete</button>
      </Tooltip>
      <Tooltip content="Edit item" placement="right">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Edit</button>
      </Tooltip>
    </div>
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 32,
    justifyContent: "center",
    padding: 80
  }}>
      <Tooltip content="Top tooltip" placement="top">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Top</button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" placement="bottom">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Bottom</button>
      </Tooltip>
      <Tooltip content="Left tooltip" placement="left">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Left</button>
      </Tooltip>
      <Tooltip content="Right tooltip" placement="right">
        <button style={{
        padding: "8px 16px",
        border: "1px solid var(--color-slate-200)",
        borderRadius: 6,
        background: "var(--color-white)",
        cursor: "pointer"
      }}>Right</button>
      </Tooltip>
    </div>
}`,...d.parameters?.docs?.source}}};const A=["Top","Bottom","Left","Right","WithDelay","WithColor","WithButton","Placements"];export{s as Bottom,a as Left,d as Placements,l as Right,n as Top,i as WithButton,p as WithColor,c as WithDelay,A as __namedExportsOrder,$ as default};
