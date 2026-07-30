import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as y,R as S}from"./iframe-BlJgP5YJ.js";import"./preload-helper-PPVm8Dsz.js";const $="_accordion_hkea8_1",P="_item_hkea8_7",W="_trigger_hkea8_14",E="_disabled_hkea8_39",D="_chevron_hkea8_47",O="_open_hkea8_52",B="_content_hkea8_56",M="_contentInner_hkea8_65",a={accordion:$,item:P,trigger:W,disabled:E,chevron:D,open:O,content:B,contentInner:M},_=y.createContext(null);function k(){const t=y.useContext(_);if(!t)throw new Error("Accordion sub-components must be used within <Accordion>");return t}const l=({type:t="single",collapsible:r,value:s,defaultValue:c,onChange:d,children:p,className:m,style:u})=>{const g=s!==void 0,N=c!==void 0?Array.isArray(c)?c:[c].filter(Boolean):[],[R,q]=y.useState(N),A=g?Array.isArray(s)?s:s?[s]:[]:R,w=new Set(A),V=y.useCallback(x=>{let h;w.has(x)?h=A.filter(Y=>Y!==x):t==="single"?h=[x]:h=[...A,x],!(t==="single"&&!r&&h.length===0)&&(g||q(h),d?.(t==="single"?h[0]||"":h))},[A,w,t,r,g,d]);return e.jsx(_.Provider,{value:{type:t,openValues:w,toggle:V,collapsible:r},children:e.jsx("div",{className:`${a.accordion} ${m||""}`,style:u,children:p})})};l.displayName="Accordion";const n=({value:t,disabled:r,children:s,className:c,style:d})=>{const{openValues:p}=k(),m=p.has(t);return e.jsx("div",{className:`${a.item} ${m?a.open:""} ${r?a.disabled:""} ${c||""}`,style:d,"data-state":m?"open":"closed","data-disabled":r?"":void 0,children:S.Children.map(s,u=>S.isValidElement(u)?S.cloneElement(u,{itemValue:t,itemDisabled:r}):u)})};n.displayName="AccordionItem";const i=({children:t,itemValue:r,itemDisabled:s,className:c,style:d})=>{const{toggle:p}=k(),m=()=>{!s&&r&&p(r)},u=g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),m())};return e.jsxs("button",{type:"button",className:`${a.trigger} ${s?a.disabled:""} ${c||""}`,style:d,onClick:m,onKeyDown:u,disabled:s,"aria-expanded":void 0,children:[t,e.jsx("svg",{className:a.chevron,width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"m6 9 6 6 6-6"})})]})};i.displayName="AccordionTrigger";const o=({children:t,itemValue:r,className:s,style:c})=>{const{openValues:d}=k(),p=r?d.has(r):!1;return e.jsx("div",{className:`${a.content} ${p?a.open:""} ${s||""}`,style:c,role:"region",hidden:!p,children:e.jsx("div",{className:a.contentInner,children:t})})};o.displayName="AccordionContent";l.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{type:{required:!1,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:"",defaultValue:{value:'"single"',computed:!1}},collapsible:{required:!1,tsType:{name:"boolean"},description:""},value:{required:!1,tsType:{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},description:""},defaultValue:{required:!1,tsType:{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string | string[]) => void",signature:{arguments:[{type:{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},name:"value"}],return:{name:"void"}}},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};n.__docgenInfo={description:"",methods:[],displayName:"AccordionItem",props:{value:{required:!0,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};i.__docgenInfo={description:"",methods:[],displayName:"AccordionTrigger",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},itemValue:{required:!1,tsType:{name:"string"},description:""},itemDisabled:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};o.__docgenInfo={description:"",methods:[],displayName:"AccordionContent",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},itemValue:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}}};const H={title:"Components/Accordion",component:l,tags:["autodocs"],argTypes:{type:{control:"select",options:["single","multiple"]},collapsible:{control:"boolean"}}},f={render:()=>e.jsxs(l,{type:"single",collapsible:!0,children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"What is your return policy?"}),e.jsx(o,{children:"We offer a 30-day return policy for all unused items. Items must be in their original packaging with all tags attached."})]}),e.jsxs(n,{value:"item-2",children:[e.jsx(i,{children:"How long does shipping take?"}),e.jsx(o,{children:"Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. We also offer overnight shipping for select locations."})]}),e.jsxs(n,{value:"item-3",children:[e.jsx(i,{children:"Do you ship internationally?"}),e.jsx(o,{children:"Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days and costs vary by destination."})]})]})},v={render:()=>e.jsxs(l,{type:"multiple",children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"Notification Settings"}),e.jsx(o,{children:"Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices."})]}),e.jsxs(n,{value:"item-2",children:[e.jsx(i,{children:"Privacy & Security"}),e.jsx(o,{children:"Your data is encrypted both in transit and at rest. We use industry-standard security protocols to protect your information."})]}),e.jsxs(n,{value:"item-3",children:[e.jsx(i,{children:"Billing & Subscription"}),e.jsx(o,{children:"We offer monthly and annual subscription plans. You can upgrade, downgrade, or cancel your subscription at any time."})]})]})},b={render:()=>e.jsxs(l,{type:"single",collapsible:!0,defaultValue:"item-1",children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"Item 1 is open by default"}),e.jsx(o,{children:"This accordion item starts open because it is set as the defaultValue."})]}),e.jsxs(n,{value:"item-2",children:[e.jsx(i,{children:"Item 2"}),e.jsx(o,{children:"This item starts closed."})]})]})},j={render:()=>{const[t,r]=y.useState("item-1");return e.jsxs("div",{children:[e.jsxs("p",{style:{marginBottom:12,fontSize:13,color:"var(--color-slate-500)"},children:["Currently open: ",t||"(none)"]}),e.jsxs(l,{type:"single",collapsible:!0,value:t,onChange:s=>r(s),children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"Controlled Item 1"}),e.jsx(o,{children:"This accordion is controlled externally. The parent component manages the open state."})]}),e.jsxs(n,{value:"item-2",children:[e.jsx(i,{children:"Controlled Item 2"}),e.jsx(o,{children:"Clicking updates the parent state which controls which item is open."})]})]})]})}},T={render:()=>e.jsxs(l,{type:"single",collapsible:!0,children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"This item is accessible"}),e.jsx(o,{children:"You can click this item to toggle its content."})]}),e.jsxs(n,{value:"item-2",disabled:!0,children:[e.jsx(i,{children:"This item is disabled"}),e.jsx(o,{children:"This content cannot be accessed because the item is disabled."})]}),e.jsxs(n,{value:"item-3",children:[e.jsx(i,{children:"This item is also accessible"}),e.jsx(o,{children:"You can click this item to toggle its content."})]})]})},C={render:()=>e.jsxs(l,{type:"single",collapsible:!1,children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"Always one open (default first)"}),e.jsx(o,{children:"Since collapsible is false, clicking an open item won't close it. One item always stays open."})]}),e.jsxs(n,{value:"item-2",children:[e.jsx(i,{children:"Try closing this"}),e.jsx(o,{children:"You can't close this by clicking it. You need to click another item to switch."})]})]})},I={render:()=>e.jsxs(l,{type:"single",collapsible:!0,children:[e.jsxs(n,{value:"item-1",children:[e.jsx(i,{children:"📦 Shipping Information"}),e.jsx(o,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("p",{children:"We offer multiple shipping options to meet your needs:"}),e.jsxs("ul",{style:{paddingLeft:20,margin:0},children:[e.jsx("li",{children:"Standard (5-7 business days) - Free"}),e.jsx("li",{children:"Express (2-3 business days) - $9.99"}),e.jsx("li",{children:"Overnight (next day) - $24.99"})]})]})})]}),e.jsxs(n,{value:"item-2",children:[e.jsx(i,{children:"💳 Payment Methods"}),e.jsx(o,{children:e.jsx("p",{children:"We accept Visa, Mastercard, American Express, PayPal, and Apple Pay."})})]})]})};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>What is your return policy?</AccordionTrigger>
        <AccordionContent>
          We offer a 30-day return policy for all unused items. Items must be in their original packaging with all tags attached.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. We also offer overnight shipping for select locations.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Do you ship internationally?</AccordionTrigger>
        <AccordionContent>
          Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days and costs vary by destination.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="multiple">
      <AccordionItem value="item-1">
        <AccordionTrigger>Notification Settings</AccordionTrigger>
        <AccordionContent>
          Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Privacy & Security</AccordionTrigger>
        <AccordionContent>
          Your data is encrypted both in transit and at rest. We use industry-standard security protocols to protect your information.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Billing & Subscription</AccordionTrigger>
        <AccordionContent>
          We offer monthly and annual subscription plans. You can upgrade, downgrade, or cancel your subscription at any time.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>Item 1 is open by default</AccordionTrigger>
        <AccordionContent>
          This accordion item starts open because it is set as the defaultValue.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Item 2</AccordionTrigger>
        <AccordionContent>
          This item starts closed.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...b.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState("item-1");
    return <div>
        <p style={{
        marginBottom: 12,
        fontSize: 13,
        color: "var(--color-slate-500)"
      }}>
          Currently open: {value || "(none)"}
        </p>
        <Accordion type="single" collapsible value={value} onChange={v => setValue(v as string)}>
          <AccordionItem value="item-1">
            <AccordionTrigger>Controlled Item 1</AccordionTrigger>
            <AccordionContent>
              This accordion is controlled externally. The parent component manages the open state.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Controlled Item 2</AccordionTrigger>
            <AccordionContent>
              Clicking updates the parent state which controls which item is open.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>;
  }
}`,...j.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>This item is accessible</AccordionTrigger>
        <AccordionContent>
          You can click this item to toggle its content.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2" disabled>
        <AccordionTrigger>This item is disabled</AccordionTrigger>
        <AccordionContent>
          This content cannot be accessed because the item is disabled.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>This item is also accessible</AccordionTrigger>
        <AccordionContent>
          You can click this item to toggle its content.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible={false}>
      <AccordionItem value="item-1">
        <AccordionTrigger>Always one open (default first)</AccordionTrigger>
        <AccordionContent>
          Since collapsible is false, clicking an open item won't close it. One item always stays open.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Try closing this</AccordionTrigger>
        <AccordionContent>
          You can't close this by clicking it. You need to click another item to switch.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>📦 Shipping Information</AccordionTrigger>
        <AccordionContent>
          <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 8
        }}>
            <p>We offer multiple shipping options to meet your needs:</p>
            <ul style={{
            paddingLeft: 20,
            margin: 0
          }}>
              <li>Standard (5-7 business days) - Free</li>
              <li>Express (2-3 business days) - $9.99</li>
              <li>Overnight (next day) - $24.99</li>
            </ul>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>💳 Payment Methods</AccordionTrigger>
        <AccordionContent>
          <p>We accept Visa, Mastercard, American Express, PayPal, and Apple Pay.</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...I.parameters?.docs?.source}}};const K=["Basic","Multiple","DefaultOpen","Controlled","DisabledItem","NonCollapsible","RichContent"];export{f as Basic,j as Controlled,b as DefaultOpen,T as DisabledItem,v as Multiple,C as NonCollapsible,I as RichContent,K as __namedExportsOrder,H as default};
