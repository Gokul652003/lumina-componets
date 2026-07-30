import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as o}from"./iframe-BlJgP5YJ.js";import{c as U}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const Y="_carousel_d3j3i_1",Z="_viewport_d3j3i_8",ee="_track_d3j3i_13",re="_slide_d3j3i_19",se="_arrow_d3j3i_28",te="_arrowPrev_d3j3i_60",ae="_arrowNext_d3j3i_64",oe="_indicators_d3j3i_68",ne="_dot_d3j3i_79",ie="_dotActive_d3j3i_97",le="_sm_d3j3i_102",ce="_md_d3j3i_116",de="_lg_d3j3i_125",s={carousel:Y,viewport:Z,track:ee,slide:re,arrow:se,arrowPrev:te,arrowNext:ae,indicators:oe,dot:ne,dotActive:ie,sm:le,md:ce,lg:de},ue=U(s.carousel,{variants:{size:{sm:s.sm,md:s.md,lg:s.lg}},defaultVariants:{size:"md"}}),u=o.forwardRef(({children:l,defaultPage:a=0,page:i,onChange:m,autoPlay:E=!1,interval:T=3e3,infinite:g=!1,pauseOnHover:R=!1,showArrows:V=!0,showIndicators:M=!0,size:O="md",color:z,height:f,className:L,style:B,...W},D)=>{const k=i!==void 0,[H,G]=o.useState(a),n=k?i:H,c=o.Children.count(l),p=Math.max(0,c-1),$=o.useRef(null),[q,F]=o.useState(!1),h=o.useCallback(d=>{let r=d;g?d<0?r=p:d>p&&(r=0):r=Math.max(0,Math.min(d,p)),k||G(r),m?.(r)},[g,p,k,m]),X=o.useCallback(()=>h(n-1),[h,n]),A=o.useCallback(()=>h(n+1),[h,n]);o.useEffect(()=>{if(!(!E||q||c<=1))return $.current=setInterval(A,T),()=>{$.current&&clearInterval($.current)}},[E,q,T,A,c]);const J=z?{...B,"--carousel-accent":z}:{...B},K=g||n>0,Q=g||n<p;return e.jsxs("div",{ref:D,className:`${ue({size:O})} ${L||""}`,style:J,role:"region","aria-roledescription":"carousel","aria-label":"Image carousel",onMouseEnter:()=>R&&F(!0),onMouseLeave:()=>R&&F(!1),...W,children:[e.jsx("div",{className:s.viewport,children:e.jsx("div",{className:s.track,style:{transform:`translateX(-${n*100}%)`},children:o.Children.map(l,(d,r)=>e.jsx("div",{className:s.slide,style:f?{minHeight:f}:void 0,role:"group","aria-roledescription":"slide","aria-label":`Slide ${r+1} of ${c}`,"aria-hidden":r!==n,children:d}))})}),V&&c>1&&e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:`${s.arrow} ${s.arrowPrev}`,onClick:X,disabled:!K,"aria-label":"Previous slide",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"m15 18-6-6 6-6"})})}),e.jsx("button",{type:"button",className:`${s.arrow} ${s.arrowNext}`,onClick:A,disabled:!Q,"aria-label":"Next slide",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"m9 18 6-6-6-6"})})})]}),M&&c>1&&e.jsx("div",{className:s.indicators,role:"tablist","aria-label":"Slides",children:Array.from({length:c},(d,r)=>e.jsx("button",{type:"button",className:`${s.dot} ${r===n?s.dotActive:""}`,onClick:()=>h(r),role:"tab","aria-selected":r===n,"aria-label":`Go to slide ${r+1}`},r))})]})});u.displayName="Carousel";u.__docgenInfo={description:"",methods:[],displayName:"Carousel",props:{children:{required:!0,tsType:{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"},description:""},defaultPage:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},page:{required:!1,tsType:{name:"number"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:""},autoPlay:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},interval:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"3000",computed:!1}},infinite:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},pauseOnHover:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showArrows:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},showIndicators:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},color:{required:!1,tsType:{name:"string"},description:""},height:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:""},size:{defaultValue:{value:'"md"',computed:!1},required:!1}},composes:["Omit","VariantProps"]};const t=(l,a,i)=>e.jsx("div",{style:{background:l,color:a,width:"100%",height:"100%",fontSize:24,fontWeight:600},children:i},i),fe={title:"Components/Carousel",component:u,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},autoPlay:{control:"boolean"},interval:{control:"number"},infinite:{control:"boolean"},pauseOnHover:{control:"boolean"},showArrows:{control:"boolean"},showIndicators:{control:"boolean"},color:{control:"color"},defaultPage:{control:"number"},height:{control:"number"}},args:{height:250,children:[t("#3B82F6","white","Slide 1"),t("#22C55E","white","Slide 2"),t("#EAB308","white","Slide 3"),t("#EF4444","white","Slide 4")]}},w={},v={args:{height:200,children:[t("#7c3aed","white","Only Slide")]}},y={args:{height:200,autoPlay:!0,interval:2e3}},x={args:{height:200,autoPlay:!0,interval:2e3,pauseOnHover:!0}},S={args:{height:200,infinite:!0}},C={args:{height:200,showArrows:!1}},b={args:{height:200,showIndicators:!1}},_={args:{height:200,color:"#7c3aed"}},j={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[e.jsx(u,{size:"sm",height:150,showIndicators:!1,children:[t("#3B82F6","white","Small"),t("#22C55E","white","Small")]}),e.jsx(u,{size:"md",height:200,showIndicators:!1,children:[t("#3B82F6","white","Medium"),t("#22C55E","white","Medium")]}),e.jsx(u,{size:"lg",height:250,showIndicators:!1,children:[t("#3B82F6","white","Large"),t("#22C55E","white","Large")]})]})},N=(l,a)=>e.jsx("div",{style:{background:`${l} center/cover no-repeat`,width:"100%",height:"100%",display:"flex",alignItems:"flex-end",padding:24,color:"white",fontSize:20,fontWeight:600,textShadow:"0 2px 4px rgba(0,0,0,0.4)"},children:a},a),P={args:{height:300,children:[N("url(https://picsum.photos/seed/1/800/400)","Mountain View"),N("url(https://picsum.photos/seed/2/800/400)","Ocean Sunset"),N("url(https://picsum.photos/seed/3/800/400)","Forest Trail")]}},I={render:function(){const[a,i]=o.useState(0);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(u,{page:a,onChange:i,height:200,children:[t("#3B82F6","white",`Page ${a+1}`),t("#22C55E","white",`Page ${a+1}`),t("#EAB308","white",`Page ${a+1}`)]}),e.jsx("div",{style:{display:"flex",gap:8,justifyContent:"center"},children:[0,1,2].map(m=>e.jsx("button",{onClick:()=>i(m),style:{padding:"4px 12px",cursor:"pointer"},children:m+1},m))})]})}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:"{}",...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    children: [slide("#7c3aed", "white", "Only Slide")]
  }
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    autoPlay: true,
    interval: 2000
  }
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    autoPlay: true,
    interval: 2000,
    pauseOnHover: true
  }
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    infinite: true
  }
}`,...S.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    showArrows: false
  }
}`,...C.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    showIndicators: false
  }
}`,...b.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    height: 200,
    color: "#7c3aed"
  }
}`,..._.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24
  }}>
      <Carousel size="sm" height={150} showIndicators={false}>
        {[slide("#3B82F6", "white", "Small"), slide("#22C55E", "white", "Small")]}
      </Carousel>
      <Carousel size="md" height={200} showIndicators={false}>
        {[slide("#3B82F6", "white", "Medium"), slide("#22C55E", "white", "Medium")]}
      </Carousel>
      <Carousel size="lg" height={250} showIndicators={false}>
        {[slide("#3B82F6", "white", "Large"), slide("#22C55E", "white", "Large")]}
      </Carousel>
    </div>
}`,...j.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    height: 300,
    children: [imgSlide("url(https://picsum.photos/seed/1/800/400)", "Mountain View"), imgSlide("url(https://picsum.photos/seed/2/800/400)", "Ocean Sunset"), imgSlide("url(https://picsum.photos/seed/3/800/400)", "Forest Trail")]
  }
}`,...P.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [page, setPage] = React.useState(0);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 12
    }}>
        <Carousel page={page} onChange={setPage} height={200}>
          {[slide("#3B82F6", "white", \`Page \${page + 1}\`), slide("#22C55E", "white", \`Page \${page + 1}\`), slide("#EAB308", "white", \`Page \${page + 1}\`)]}
        </Carousel>
        <div style={{
        display: "flex",
        gap: 8,
        justifyContent: "center"
      }}>
          {[0, 1, 2].map(i => <button key={i} onClick={() => setPage(i)} style={{
          padding: "4px 12px",
          cursor: "pointer"
        }}>
              {i + 1}
            </button>)}
        </div>
      </div>;
  }
}`,...I.parameters?.docs?.source}}};const we=["Default","SingleSlide","AutoPlay","AutoPlayPauseOnHover","Infinite","WithoutArrows","WithoutIndicators","CustomColor","Sizes","ImageSlides","Controlled"];export{y as AutoPlay,x as AutoPlayPauseOnHover,I as Controlled,_ as CustomColor,w as Default,P as ImageSlides,S as Infinite,v as SingleSlide,j as Sizes,C as WithoutArrows,b as WithoutIndicators,we as __namedExportsOrder,fe as default};
