import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as i}from"./iframe-BlJgP5YJ.js";import{c as te}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const re="_wrapper_1e1vq_2",se="_label_1e1vq_10",ne="_helper_1e1vq_16",ae="_errorText_1e1vq_21",oe="_trigger_1e1vq_26",ie="_triggerOpen_1e1vq_44",le="_disabled_1e1vq_52",ce="_value_1e1vq_57",me="_error_1e1vq_21",ue="_clockIcon_1e1vq_67",de="_placeholder_1e1vq_80",pe="_clearBtn_1e1vq_84",he="_chevron_1e1vq_101",ge="_panel_1e1vq_111",ve="_body_1e1vq_138",fe="_col_1e1vq_147",xe="_colLabel_1e1vq_156",_e="_wheel_1e1vq_165",be="_item_1e1vq_185",Se="_itemActive_1e1vq_208",Te="_itemText_1e1vq_216",je="_footer_1e1vq_229",we="_nowBtn_1e1vq_237",ye="_sm_1e1vq_271",Ne="_md_1e1vq_331",ke="_lg_1e1vq_348",r={wrapper:re,label:se,helper:ne,errorText:ae,trigger:oe,triggerOpen:ie,disabled:le,value:ce,error:me,clockIcon:ue,placeholder:de,clearBtn:pe,chevron:he,panel:ge,body:ve,col:fe,colLabel:xe,wheel:_e,item:be,itemActive:Se,itemText:Te,footer:je,nowBtn:we,sm:ye,md:Ne,lg:ke},qe=te(r.wrapper,{variants:{size:{sm:r.sm,md:r.md,lg:r.lg}},defaultVariants:{size:"md"}});function E(s){if(!s)return;const a=s.split(":"),n=new Date;return n.setHours(parseInt(a[0],10)||0),n.setMinutes(parseInt(a[1],10)||0),n.setSeconds(parseInt(a[2],10)||0),n.setMilliseconds(0),n}function Ce(s,a){if(!s)return;const n=String(s.getHours()).padStart(2,"0"),c=String(s.getMinutes()).padStart(2,"0"),m=String(s.getSeconds()).padStart(2,"0");return a?`${n}:${c}:${m}`:`${n}:${c}`}function $e(s,a,n){if(!s)return"";const c=s.getHours(),m=s.getMinutes(),u=s.getSeconds();if(a==="24h")return`${String(c).padStart(2,"0")}:${String(m).padStart(2,"0")}${n?`:${String(u).padStart(2,"0")}`:""}`;const x=(c+11)%12+1;return`${String(x).padStart(2,"0")}:${String(m).padStart(2,"0")}${n?`:${String(u).padStart(2,"0")}`:""} ${c<12?"AM":"PM"}`}function I(s,a,n){return Math.min(Math.max(s,a),n)}const l=({value:s,defaultValue:a,onChange:n,format:c="12h",showSeconds:m=!1,minuteStep:u=1,label:x,helperText:z,error:_,placeholder:F="Select time",size:H="md",disabled:b,showNow:R=!1,className:K,style:G})=>{const[J,Q]=i.useState(E(a)),L=s!==void 0,d=L?E(s):J,[g,S]=i.useState(!1),B=i.useRef(null),T=i.useRef({h:null,m:null,s:null}),j=i.useCallback(t=>{L||Q(t),n?.(Ce(t,m))},[L,n,m]),U=i.useCallback(t=>{t.stopPropagation(),j(void 0)},[j]);i.useEffect(()=>{const t=o=>{B.current&&!B.current.contains(o.target)&&S(!1)};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[]);const p=d?.getHours()??0,v=d?.getMinutes()??0,f=d?.getSeconds()??0,W=p<12,h=i.useCallback((t,o,O)=>{const D=new Date;D.setHours(I(t,0,23),I(Math.round(o/u)*u,0,59),I(O,0,59),0),j(D)},[j,u]);i.useEffect(()=>{if(!g)return;const t=setTimeout(()=>{Object.values(T.current).forEach(o=>{if(!o)return;o.querySelector(`.${r.itemActive}`)?.scrollIntoView({block:"center",behavior:"auto"})})},50);return()=>clearTimeout(t)},[g,d]);const X=c==="12h"?Array.from({length:12},(t,o)=>o+1):Array.from({length:24},(t,o)=>o),Y=Array.from({length:Math.ceil(60/u)},(t,o)=>o*u),Z=Array.from({length:60},(t,o)=>o),ee=`${qe({size:H})} ${_?r.error:""} ${b?r.disabled:""} ${K||""}`;return e.jsxs("div",{ref:B,className:ee,style:G,children:[x&&e.jsx("span",{className:r.label,children:x}),e.jsxs("div",{className:`${r.trigger} ${g?r.triggerOpen:""}`,onClick:()=>{b||S(t=>!t)},tabIndex:b?-1:0,role:"combobox","aria-expanded":g,"aria-haspopup":"listbox",onKeyDown:t=>{t.key==="Enter"&&!b&&S(o=>!o)},children:[e.jsxs("svg",{className:r.clockIcon,width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("polyline",{points:"12 6 12 12 16 14"})]}),e.jsx("span",{className:`${r.value} ${d?"":r.placeholder}`,children:d?$e(d,c,m):F}),d?e.jsx("button",{type:"button",className:r.clearBtn,onClick:U,tabIndex:-1,"aria-label":"Clear time",children:e.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("path",{d:"M18 6 6 18"}),e.jsx("path",{d:"m6 6 12 12"})]})}):e.jsx("svg",{className:r.chevron,width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"m6 9 6 6 6-6"})})]}),g&&e.jsxs("div",{className:r.panel,children:[e.jsxs("div",{className:r.body,children:[e.jsxs("div",{className:r.col,children:[e.jsx("span",{className:r.colLabel,children:"Hour"}),e.jsx("div",{className:r.wheel,ref:t=>{T.current.h=t},children:X.map(t=>{const o=c==="12h"?(p+11)%12+1===t:p===t;return e.jsx("button",{type:"button",className:`${r.item} ${o?r.itemActive:""}`,onClick:()=>{h(c==="24h"?t:W?t%12:t%12+12,v,f)},children:e.jsx("span",{className:r.itemText,children:String(t).padStart(2,"0")})},t)})})]}),e.jsxs("div",{className:r.col,children:[e.jsx("span",{className:r.colLabel,children:"Min"}),e.jsx("div",{className:r.wheel,ref:t=>{T.current.m=t},children:Y.map(t=>e.jsx("button",{type:"button",className:`${r.item} ${v===t?r.itemActive:""}`,onClick:()=>h(p,t,f),children:e.jsx("span",{className:r.itemText,children:String(t).padStart(2,"0")})},t))})]}),m&&e.jsxs("div",{className:r.col,children:[e.jsx("span",{className:r.colLabel,children:"Sec"}),e.jsx("div",{className:r.wheel,ref:t=>{T.current.s=t},children:Z.map(t=>e.jsx("button",{type:"button",className:`${r.item} ${f===t?r.itemActive:""}`,onClick:()=>h(p,v,t),children:e.jsx("span",{className:r.itemText,children:String(t).padStart(2,"0")})},t))})]}),c==="12h"&&e.jsxs("div",{className:r.col,children:[e.jsx("span",{className:r.colLabel,children:" "}),e.jsx("div",{className:r.wheel,children:["AM","PM"].map(t=>e.jsx("button",{type:"button",className:`${r.item} ${W===(t==="AM")?r.itemActive:""}`,onClick:()=>{const o=t==="AM";o!==W&&h(o?p-12:p+12,v,f)},children:e.jsx("span",{className:r.itemText,children:t})},t))})]})]}),R&&e.jsx("div",{className:r.footer,children:e.jsxs("button",{type:"button",className:r.nowBtn,onClick:()=>{const t=new Date;h(t.getHours(),t.getMinutes(),t.getSeconds()),S(!1)},children:[e.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("polyline",{points:"12 6 12 12 16 14"})]}),"Now"]})})]}),_&&e.jsx("span",{className:r.errorText,children:_}),z&&!_&&e.jsx("span",{className:r.helper,children:z})]})};l.displayName="TimePicker";l.__docgenInfo={description:"",methods:[],displayName:"TimePicker",props:{value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(time: string | undefined) => void",signature:{arguments:[{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"time"}],return:{name:"void"}}},description:""},format:{required:!1,tsType:{name:"union",raw:'"12h" | "24h"',elements:[{name:"literal",value:'"12h"'},{name:"literal",value:'"24h"'}]},description:"",defaultValue:{value:'"12h"',computed:!1}},showSeconds:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},minuteStep:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Select time"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:""},showNow:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};const Le={title:"Components/TimePicker",component:l,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},format:{control:"select",options:["12h","24h"]},showSeconds:{control:"boolean"},minuteStep:{control:{type:"number",min:1,max:30,step:1}},label:{control:"text"},placeholder:{control:"text"},error:{control:"text"},helperText:{control:"text"},disabled:{control:"boolean"},showNow:{control:"boolean"}}},w={args:{label:"Time",placeholder:"Select time"}},y={render:s=>{const[a,n]=i.useState("14:30");return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"Meeting time",format:"12h"}},N={render:s=>{const[a,n]=i.useState("14:30");return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"Meeting time",format:"24h"}},k={render:s=>{const[a,n]=i.useState("09:15:45");return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"Precise time",format:"12h",showSeconds:!0}},q={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsx(l,{label:"Small",size:"sm"}),e.jsx(l,{label:"Medium",size:"md"}),e.jsx(l,{label:"Large",size:"lg"})]})},C={render:s=>{const[a,n]=i.useState("10:00");return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"15-minute intervals",minuteStep:15,format:"12h"}},$={render:s=>{const[a,n]=i.useState();return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"12-hour format",format:"12h"}},M={render:s=>{const[a,n]=i.useState("16:00");return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"24-hour format",format:"24h"}},P={args:{label:"Departure time",error:"Please select a valid time"}},A={args:{label:"Fixed time",value:"12:00",disabled:!0}},V={render:s=>{const[a,n]=i.useState("08:30");return e.jsx(l,{...s,value:a,onChange:n})},args:{label:"With Now button",showNow:!0,format:"12h"}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Time",
    placeholder: "Select time"
  }
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState("14:30");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "Meeting time",
    format: "12h"
  }
}`,...y.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState("14:30");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "Meeting time",
    format: "24h"
  }
}`,...N.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState("09:15:45");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "Precise time",
    format: "12h",
    showSeconds: true
  }
}`,...k.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <TimePicker label="Small" size="sm" />
      <TimePicker label="Medium" size="md" />
      <TimePicker label="Large" size="lg" />
    </div>
}`,...q.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState("10:00");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "15-minute intervals",
    minuteStep: 15,
    format: "12h"
  }
}`,...C.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState<string>();
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "12-hour format",
    format: "12h"
  }
}`,...$.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState("16:00");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "24-hour format",
    format: "24h"
  }
}`,...M.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Departure time",
    error: "Please select a valid time"
  }
}`,...P.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Fixed time",
    value: "12:00",
    disabled: true
  }
}`,...A.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [time, setTime] = useState("08:30");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "With Now button",
    showNow: true,
    format: "12h"
  }
}`,...V.parameters?.docs?.source}}};const Be=["Basic","WithValue12h","WithValue24h","WithSeconds","Sizes","MinuteStepFive","Format12h","Format24h","Error","Disabled","WithNow"];export{w as Basic,A as Disabled,P as Error,$ as Format12h,M as Format24h,C as MinuteStepFive,q as Sizes,V as WithNow,k as WithSeconds,y as WithValue12h,N as WithValue24h,Be as __namedExportsOrder,Le as default};
