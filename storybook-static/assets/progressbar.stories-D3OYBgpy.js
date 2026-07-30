import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as f}from"./iframe-BlJgP5YJ.js";import{c as j}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const T="_wrapper_43t6c_1",P="_header_43t6c_8",z="_label_43t6c_14",B="_valueText_43t6c_19",q="_track_43t6c_25",N="_fill_43t6c_32",C="_striped_43t6c_39",I="_animated_43t6c_44",L="_indeterminate_43t6c_56",E="_sm_43t6c_70",A="_md_43t6c_77",k="_lg_43t6c_84",e={wrapper:T,header:P,label:z,valueText:B,track:q,fill:N,striped:C,animated:I,indeterminate:L,sm:E,md:A,lg:k},M=j(e.wrapper,{variants:{size:{sm:e.sm,md:e.md,lg:e.lg}},defaultVariants:{size:"md"}});function W(r){return Math.min(100,Math.max(0,r))}const t=({value:r,size:v="md",color:n,label:s,showValue:h,striped:b,animated:x,className:S,style:w})=>{const l=r==null,_=r!==void 0?W(r):0,V=n?{"--progress-fill":n}:{},y=[e.fill,l?e.indeterminate:"",b?e.striped:"",x?e.animated:""].filter(Boolean).join(" ");return a.jsxs("div",{className:`${M({size:v})} ${S||""}`,style:w,children:[(s||h)&&a.jsxs("div",{className:e.header,children:[s&&a.jsx("span",{className:e.label,children:s}),h&&!l&&a.jsxs("span",{className:e.valueText,children:[_,"%"]})]}),a.jsx("div",{className:e.track,role:"progressbar","aria-valuenow":l?void 0:_,"aria-valuemin":0,"aria-valuemax":100,"aria-label":s||"Progress",children:a.jsx("div",{className:y,style:{...V,...l?{}:{width:`${_}%`}}})})]})};t.displayName="ProgressBar";t.__docgenInfo={description:"",methods:[],displayName:"ProgressBar",props:{value:{required:!1,tsType:{name:"number"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},color:{required:!1,tsType:{name:"string"},description:""},label:{required:!1,tsType:{name:"string"},description:""},showValue:{required:!1,tsType:{name:"boolean"},description:""},striped:{required:!1,tsType:{name:"boolean"},description:""},animated:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};const O={title:"Components/ProgressBar",component:t,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},value:{control:{type:"range",min:0,max:100,step:1}},color:{control:"color"},striped:{control:"boolean"},animated:{control:"boolean"},showValue:{control:"boolean"},label:{control:"text"}}},o={args:{value:60}},i={args:{label:"Upload progress",value:66,showValue:!0}},c={render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsx(t,{label:"Small",size:"sm",value:45,showValue:!0}),a.jsx(t,{label:"Medium",size:"md",value:65,showValue:!0}),a.jsx(t,{label:"Large",size:"lg",value:85,showValue:!0})]})},d={args:{label:"Success",value:80,color:"#22C55E",showValue:!0}},u={args:{label:"Striped",value:70,striped:!0,showValue:!0}},m={args:{label:"Animated striped",value:55,striped:!0,animated:!0,showValue:!0}},p={args:{label:"Loading..."}},g={render:()=>{const[r,v]=f.useState(0);return f.useEffect(()=>{const n=setInterval(()=>{v(s=>s>=100?0:s+5)},300);return()=>clearInterval(n)},[]),a.jsx(t,{label:"Processing",value:r,showValue:!0,striped:!0,animated:!0})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: 60
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Upload progress",
    value: 66,
    showValue: true
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <ProgressBar label="Small" size="sm" value={45} showValue />
      <ProgressBar label="Medium" size="md" value={65} showValue />
      <ProgressBar label="Large" size="lg" value={85} showValue />
    </div>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Success",
    value: 80,
    color: "#22C55E",
    showValue: true
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Striped",
    value: 70,
    striped: true,
    showValue: true
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Animated striped",
    value: 55,
    striped: true,
    animated: true,
    showValue: true
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Loading..."
  }
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState(0);
    useEffect(() => {
      const t = setInterval(() => {
        setValue(v => v >= 100 ? 0 : v + 5);
      }, 300);
      return () => clearInterval(t);
    }, []);
    return <ProgressBar label="Processing" value={value} showValue striped animated />;
  }
}`,...g.parameters?.docs?.source}}};const F=["Basic","WithLabel","Sizes","WithColor","Striped","AnimatedStriped","Indeterminate","AnimatedLoading"];export{g as AnimatedLoading,m as AnimatedStriped,o as Basic,p as Indeterminate,c as Sizes,u as Striped,d as WithColor,i as WithLabel,F as __namedExportsOrder,O as default};
