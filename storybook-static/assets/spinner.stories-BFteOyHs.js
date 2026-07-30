import{j as e}from"./jsx-runtime-u17CrQMm.js";import"./iframe-BlJgP5YJ.js";import{c as z}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const w="_spinner_112cp_1",b="_border_112cp_31",h="_grow_112cp_40",I="_dots_112cp_47",V="_dot_112cp_47",C="_xs_112cp_65",q="_sm_112cp_79",N="_md_112cp_93",T="_lg_112cp_107",A="_xl_112cp_121",D="_slow_112cp_136",L="_normal_112cp_140",$="_fast_112cp_144",r={spinner:w,border:b,grow:h,dots:I,dot:V,xs:C,sm:q,md:N,lg:T,xl:A,slow:D,normal:L,fast:$},S=z(r.spinner,{variants:{variant:{border:r.border,grow:r.grow,dots:r.dots},size:{xs:r.xs,sm:r.sm,md:r.md,lg:r.lg,xl:r.xl},speed:{slow:r.slow,normal:r.normal,fast:r.fast}},defaultVariants:{variant:"border",size:"md",speed:"normal"}}),s=({variant:n="border",size:g="md",speed:x="normal",color:u,label:v="Loading...",className:y,style:f})=>{const _=u?{color:u,...f}:{...f};return n==="dots"?e.jsxs("span",{role:"status",className:`${S({variant:n,size:g,speed:x})} ${y||""}`,style:_,children:[Array.from({length:3}).map((P,j)=>e.jsx("span",{className:r.dot},j)),e.jsx("span",{className:"sr-only",children:v})]}):e.jsx("span",{role:"status",className:`${S({variant:n,size:g,speed:x})} ${y||""}`,style:_,children:e.jsx("span",{className:"sr-only",children:v})})};s.displayName="Spinner";s.__docgenInfo={description:"",methods:[],displayName:"Spinner",props:{color:{required:!1,tsType:{name:"string"},description:""},label:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Loading..."',computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},variant:{defaultValue:{value:'"border"',computed:!1},required:!1},size:{defaultValue:{value:'"md"',computed:!1},required:!1},speed:{defaultValue:{value:'"normal"',computed:!1},required:!1}},composes:["VariantProps"]};const W={title:"Components/Spinner",component:s,tags:["autodocs"],argTypes:{variant:{control:"select",options:["border","grow","dots"]},size:{control:"select",options:["xs","sm","md","lg","xl"]},speed:{control:"select",options:["slow","normal","fast"]},color:{control:"color"},label:{control:"text"}}},a={args:{variant:"border"}},t={args:{variant:"grow"}},o={args:{variant:"dots"}},i={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[e.jsx(s,{size:"xs"}),e.jsx(s,{size:"sm"}),e.jsx(s,{size:"md"}),e.jsx(s,{size:"lg"}),e.jsx(s,{size:"xl"})]})},l={render:()=>e.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[e.jsx(s,{speed:"slow"}),e.jsx(s,{speed:"normal"}),e.jsx(s,{speed:"fast"})]})},d={args:{variant:"border",color:"#7c3aed"}},c={render:()=>e.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[e.jsx(s,{variant:"border"}),e.jsx(s,{variant:"grow"}),e.jsx(s,{variant:"dots"})]})},p={render:()=>e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[e.jsx(s,{size:"sm"}),e.jsx("span",{children:"Loading..."})]})},m={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[e.jsx("div",{style:{display:"flex",gap:16,alignItems:"center"},children:["xs","sm","md","lg","xl"].map(n=>e.jsx(s,{variant:"border",size:n},n))}),e.jsx("div",{style:{display:"flex",gap:16,alignItems:"center"},children:["xs","sm","md","lg","xl"].map(n=>e.jsx(s,{variant:"grow",size:n},n))}),e.jsx("div",{style:{display:"flex",gap:16,alignItems:"center"},children:["xs","sm","md","lg","xl"].map(n=>e.jsx(s,{variant:"dots",size:n},n))})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "border"
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "grow"
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "dots"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 16,
    alignItems: "center"
  }}>
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 24,
    alignItems: "center"
  }}>
      <Spinner speed="slow" />
      <Spinner speed="normal" />
      <Spinner speed="fast" />
    </div>
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "border",
    color: "#7c3aed"
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 24,
    alignItems: "center"
  }}>
      <Spinner variant="border" />
      <Spinner variant="grow" />
      <Spinner variant="dots" />
    </div>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    alignItems: "center"
  }}>
      <Spinner size="sm" />
      <span>Loading...</span>
    </div>
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24
  }}>
      <div style={{
      display: "flex",
      gap: 16,
      alignItems: "center"
    }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map(s => <Spinner key={s} variant="border" size={s} />)}
      </div>
      <div style={{
      display: "flex",
      gap: 16,
      alignItems: "center"
    }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map(s => <Spinner key={s} variant="grow" size={s} />)}
      </div>
      <div style={{
      display: "flex",
      gap: 16,
      alignItems: "center"
    }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map(s => <Spinner key={s} variant="dots" size={s} />)}
      </div>
    </div>
}`,...m.parameters?.docs?.source}}};const O=["Border","Grow","Dots","Sizes","Speeds","CustomColor","Variants","WithText","AllSizesAllVariants"];export{m as AllSizesAllVariants,a as Border,d as CustomColor,o as Dots,t as Grow,i as Sizes,l as Speeds,c as Variants,p as WithText,O as __namedExportsOrder,W as default};
