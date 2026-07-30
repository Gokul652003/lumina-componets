import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r,R as be}from"./iframe-BlJgP5YJ.js";import{c as ve}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const _e="_wrapper_7r2ma_1",Se="_label_7r2ma_8",xe="_helper_7r2ma_13",we="_errorText_7r2ma_18",ke="_triggerContainer_7r2ma_23",ye="_noChevron_7r2ma_47",Ce="_trigger_7r2ma_23",je="_searchInput_7r2ma_64",Oe="_tag_7r2ma_81",Te="_tagRemove_7r2ma_93",Me="_placeholder_7r2ma_111",Ie="_leftIcon_7r2ma_116",Ne="_clickable_7r2ma_127",Ve="_clearBtn_7r2ma_141",Le="_dropdown_7r2ma_161",Re="_optionGroupLabel_7r2ma_176",qe="_option_7r2ma_176",Fe="_highlighted_7r2ma_197",De="_selected_7r2ma_200",$e="_disabled_7r2ma_203",Ae="_optionCheck_7r2ma_208",Ee="_optionLabel_7r2ma_216",Be="_noOptions_7r2ma_226",Ge="_outlined_7r2ma_234",ze="_filled_7r2ma_244",We="_flushed_7r2ma_255",Ke="_error_7r2ma_18",He="_sm_7r2ma_274",Ue="_md_7r2ma_317",Qe="_lg_7r2ma_359",Je="_hasLeftIcon_7r2ma_405",l={wrapper:_e,label:Se,helper:xe,errorText:we,triggerContainer:ke,noChevron:ye,trigger:Ce,searchInput:je,tag:Oe,tagRemove:Te,placeholder:Me,leftIcon:Ie,clickable:Ne,clearBtn:Ve,dropdown:Le,optionGroupLabel:Re,option:qe,highlighted:Fe,selected:De,disabled:$e,optionCheck:Ae,optionLabel:Ee,noOptions:Be,outlined:Ge,filled:ze,flushed:We,error:Ke,sm:He,md:Ue,lg:Qe,hasLeftIcon:Je},Xe=ve(l.wrapper,{variants:{variant:{outlined:l.outlined,filled:l.filled,flushed:l.flushed}},defaultVariants:{variant:"outlined"}});function P(s){return"options"in s}function Ye(s){return s.reduce((i,o)=>P(o)?i.concat(o.options):i.concat(o),[])}const u=({label:s,helperText:i,error:o,size:ee="md",variant:ae="outlined",leftIcon:y,onLeftIconClick:K,clearable:te,placeholder:le,options:_,value:H,defaultValue:re,onChange:m,disabled:h,className:ne,style:se,dropdownMaxHeight:U})=>{const[oe,C]=r.useState(re??[]),p=H!==void 0,c=p?H:oe,[b,Q]=r.useState(!1),[g,F]=r.useState(""),[D,f]=r.useState(0),$=r.useRef(null),A=r.useRef(null),E=r.useRef(null),S=r.useMemo(()=>_?Ye(_):[],[_]),x=r.useMemo(()=>{if(!g)return S;const e=g.toLowerCase();return S.filter(a=>a.label.toLowerCase().includes(e))},[S,g]),B=r.useMemo(()=>new Set(c),[c]),G=r.useCallback(e=>{const a=B.has(e)?c.filter(n=>n!==e):[...c,e];p||C(a),m?.(a),F(""),f(0),A.current?.focus()},[c,B,p,m]),ce=r.useCallback(e=>{e.stopPropagation(),p||C([]),m?.([])},[p,m]),ie=r.useCallback(e=>a=>{a.stopPropagation();const n=c.filter(k=>k!==e);p||C(n),m?.(n)},[c,p,m]),w=r.useCallback(()=>{h||(Q(!0),f(0),setTimeout(()=>A.current?.focus(),0))},[h]),v=r.useCallback(()=>{Q(!1),F(""),f(0)},[]),J=r.useCallback(()=>{h||(b?v():w())},[h,b,v,w]),ue=r.useCallback(e=>{F(e.target.value),f(0)},[]),z=r.useCallback(e=>{setTimeout(()=>{const a=E.current?.querySelectorAll("[data-option-index]");a&&a[e]&&a[e].scrollIntoView({block:"nearest"})},0)},[]),de=r.useCallback(e=>{if(e.key==="Backspace"&&!g&&c.length>0){const a=c.slice(0,-1);p||C(a),m?.(a);return}if(e.key==="Escape"){v();return}if(!b){if(e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Enter"){w();return}return}if(e.key==="ArrowDown"){e.preventDefault(),f(a=>{const n=Math.min(a+1,x.length-1);return z(n),n});return}if(e.key==="ArrowUp"){e.preventDefault(),f(a=>{const n=Math.max(a-1,0);return z(n),n});return}if(e.key==="Enter"){const a=x[D];a&&!a.disabled&&G(a.value);return}},[g,c,p,m,b,x,D,G,v,w,z]);r.useEffect(()=>{const e=a=>{$.current&&!$.current.contains(a.target)&&v()};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[v]);const pe=l[ee]||l.md,me=`${Xe({variant:ae})} ${pe} ${h?l.disabled:""} ${o?l.error:""} ${ne||""}`,he=r.useMemo(()=>{const e=new Map(S.map(a=>[a.value,a.label]));return c.map(a=>({value:a,label:e.get(a)||a}))},[c,S]),X=te&&c.length>0&&!h,Y=U?{"--dropdown-max-height":`${U}px`}:{},W=(e,a)=>{const n=B.has(e.value),k=a===D;return t.jsxs("div",{"data-option-index":a,className:`${l.option} ${n?l.selected:""} ${k?l.highlighted:""} ${e.disabled?l.disabled:""}`,onMouseEnter:()=>f(a),onClick:()=>{e.disabled||G(e.value)},children:[t.jsx("span",{className:l.optionLabel,children:e.label}),n&&t.jsx("span",{className:l.optionCheck,children:t.jsx("svg",{viewBox:"0 0 12 12",fill:"none",width:"12",height:"12",children:t.jsx("path",{d:"M2 6.5L5 9.5L10 3",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]},e.value)},ge=()=>{if(!b||!_)return null;if(g&&x.length===0)return t.jsx("div",{className:l.dropdown,style:Y,ref:E,children:t.jsx("div",{className:l.noOptions,children:"No options found"})});let e=0;return t.jsx("div",{className:l.dropdown,style:Y,ref:E,children:g?x.map((a,n)=>W(a,n)):_.map(a=>{if(P(a)){const k=e;return e+=a.options.length,t.jsxs(be.Fragment,{children:[t.jsx("div",{className:l.optionGroupLabel,children:a.label}),a.options.map(Z=>{const fe=k+a.options.indexOf(Z);return W(Z,fe)})]},a.label)}const n=e++;return W(a,n)})})};return t.jsxs("div",{ref:$,className:me,style:se,children:[s&&t.jsx("span",{className:l.label,children:s}),t.jsxs("div",{className:`${l.triggerContainer} ${X?l.noChevron:""}`,children:[y&&(K?t.jsx("button",{type:"button",className:`${l.leftIcon} ${l.clickable}`,onClick:K,tabIndex:-1,children:y}):t.jsx("span",{className:l.leftIcon,children:y})),t.jsxs("div",{className:`${l.trigger} ${y?l.hasLeftIcon:""}`,onClick:J,tabIndex:h?-1:0,onKeyDown:e=>{e.key==="Enter"&&J()},children:[he.map(e=>t.jsxs("span",{className:l.tag,children:[e.label,t.jsx("button",{type:"button",className:l.tagRemove,onClick:ie(e.value),tabIndex:-1,children:"✕"})]},e.value)),t.jsx("input",{ref:A,type:"text",className:l.searchInput,placeholder:c.length===0?le||"Select...":"",value:g,onChange:ue,onKeyDown:de,onFocus:()=>{b||w()},disabled:h,onClick:e=>e.stopPropagation()})]}),X&&t.jsx("button",{type:"button",className:l.clearBtn,onClick:ce,tabIndex:-1,children:"✕"})]}),ge(),o&&t.jsx("span",{className:l.errorText,children:o}),i&&!o&&t.jsx("span",{className:l.helper,children:i})]})};u.displayName="MultiSelect";u.__docgenInfo={description:"",methods:[],displayName:"MultiSelect",props:{label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"outlined" | "filled" | "flushed"',elements:[{name:"literal",value:'"outlined"'},{name:"literal",value:'"filled"'},{name:"literal",value:'"flushed"'}]},description:"",defaultValue:{value:'"outlined"',computed:!1}},leftIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},onLeftIconClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},clearable:{required:!1,tsType:{name:"boolean"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},options:{required:!1,tsType:{name:"union",raw:"MultiSelectOption[] | MultiSelectOptionGroup[]",elements:[{name:"Array",elements:[{name:"MultiSelectOption"}],raw:"MultiSelectOption[]"},{name:"Array",elements:[{name:"MultiSelectOptionGroup"}],raw:"MultiSelectOptionGroup[]"}]},description:""},value:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},defaultValue:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"value"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},dropdownMaxHeight:{required:!1,tsType:{name:"number"},description:""}}};const ta={title:"Components/MultiSelect",component:u,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},variant:{control:"select",options:["outlined","filled","flushed"]},error:{control:"text"},helperText:{control:"text"},placeholder:{control:"text"},label:{control:"text"},clearable:{control:"boolean"},disabled:{control:"boolean"}}},d=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"},{value:"qwik",label:"Qwik"}],j={args:{label:"Frameworks",placeholder:"Select frameworks...",options:d}},O={render:s=>{const[i,o]=r.useState(["react","vue"]);return t.jsx(u,{...s,value:i,onChange:o})},args:{label:"Frameworks",placeholder:"Select frameworks...",options:d}},T={render:s=>{const[i,o]=r.useState(["react"]);return t.jsx(u,{...s,value:i,onChange:o,clearable:!0})},args:{label:"Frameworks",placeholder:"Select frameworks...",options:d}},M={args:{label:"Technologies",placeholder:"Select...",options:[{label:"Frontend",options:[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"}]},{label:"Backend",options:[{value:"node",label:"Node.js"},{value:"python",label:"Python"},{value:"go",label:"Go"}]}]}},I={args:{label:"Frameworks",placeholder:"Select...",options:[{value:"react",label:"React"},{value:"vue",label:"Vue",disabled:!0},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte",disabled:!0}]}},N={args:{label:"Frameworks",placeholder:"Select...",options:d,error:"This field is required"}},V={render:()=>t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[t.jsx(u,{label:"Small",size:"sm",placeholder:"Select...",options:d}),t.jsx(u,{label:"Medium",size:"md",placeholder:"Select...",options:d}),t.jsx(u,{label:"Large",size:"lg",placeholder:"Select...",options:d})]})},L={render:()=>t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[t.jsx(u,{label:"Outlined",variant:"outlined",placeholder:"Select...",options:d}),t.jsx(u,{label:"Filled",variant:"filled",placeholder:"Select...",options:d}),t.jsx(u,{label:"Flushed",variant:"flushed",placeholder:"Select...",options:d})]})},R={render:s=>{const[i,o]=r.useState([]);return t.jsx(u,{...s,value:i,onChange:o})},args:{label:"Frameworks",placeholder:"Select...",options:d,leftIcon:t.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[t.jsx("circle",{cx:"11",cy:"11",r:"8"}),t.jsx("path",{d:"m21 21-4.35-4.35"})]})}},q={render:s=>{const[i]=r.useState(["react"]);return t.jsx(u,{...s,value:i,disabled:!0})},args:{label:"Frameworks",placeholder:"Select...",options:d}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Frameworks",
    placeholder: "Select frameworks...",
    options: defaultOptions
  }
}`,...j.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState(["react", "vue"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select frameworks...",
    options: defaultOptions
  }
}`,...O.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState(["react"]);
    return <MultiSelect {...args} value={value} onChange={setValue} clearable />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select frameworks...",
    options: defaultOptions
  }
}`,...T.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Technologies",
    placeholder: "Select...",
    options: [{
      label: "Frontend",
      options: [{
        value: "react",
        label: "React"
      }, {
        value: "vue",
        label: "Vue"
      }, {
        value: "angular",
        label: "Angular"
      }]
    }, {
      label: "Backend",
      options: [{
        value: "node",
        label: "Node.js"
      }, {
        value: "python",
        label: "Python"
      }, {
        value: "go",
        label: "Go"
      }]
    }]
  }
}`,...M.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: [{
      value: "react",
      label: "React"
    }, {
      value: "vue",
      label: "Vue",
      disabled: true
    }, {
      value: "angular",
      label: "Angular"
    }, {
      value: "svelte",
      label: "Svelte",
      disabled: true
    }]
  }
}`,...I.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: defaultOptions,
    error: "This field is required"
  }
}`,...N.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24
  }}>
      <MultiSelect label="Small" size="sm" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Medium" size="md" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Large" size="lg" placeholder="Select..." options={defaultOptions} />
    </div>
}`,...V.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24
  }}>
      <MultiSelect label="Outlined" variant="outlined" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Filled" variant="filled" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Flushed" variant="flushed" placeholder="Select..." options={defaultOptions} />
    </div>
}`,...L.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState<string[]>([]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: defaultOptions,
    leftIcon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
  }
}`,...R.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value] = useState(["react"]);
    return <MultiSelect {...args} value={value} disabled />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: defaultOptions
  }
}`,...q.parameters?.docs?.source}}};const la=["Basic","Controlled","Clearable","WithGroups","WithDisabledOptions","Error","Sizes","Variants","WithLeftIcon","Disabled"];export{j as Basic,T as Clearable,O as Controlled,q as Disabled,N as Error,V as Sizes,L as Variants,I as WithDisabledOptions,M as WithGroups,R as WithLeftIcon,la as __namedExportsOrder,ta as default};
