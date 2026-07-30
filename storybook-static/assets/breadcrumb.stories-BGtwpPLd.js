import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as C}from"./iframe-BlJgP5YJ.js";import{c as B}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const z="_breadcrumb_xlmwi_1",P="_list_xlmwi_5",E="_item_xlmwi_15",W="_disabled_xlmwi_21",A="_active_xlmwi_25",N="_itemIcon_xlmwi_30",D="_label_xlmwi_36",V="_link_xlmwi_41",R="_separator_xlmwi_58",T="_sepIcon_xlmwi_66",M="_sm_xlmwi_72",q="_md_xlmwi_90",$="_lg_xlmwi_94",s={breadcrumb:z,list:P,item:E,disabled:W,active:A,itemIcon:N,label:D,link:V,separator:R,sepIcon:T,sm:M,md:q,lg:$},O=B(s.breadcrumb,{variants:{size:{sm:s.sm,md:s.md,lg:s.lg}},defaultVariants:{size:"md"}}),G=e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:s.sepIcon,children:e.jsx("path",{d:"m9 18 6-6-6-6"})}),a=C.forwardRef(({items:n,separator:w=G,size:y="md",maxItems:g,color:x,className:H,style:k,...I},L)=>{const S=x?{...k,"--breadcrumb-accent":x}:{...k},v=(()=>{if(!g||n.length<=g)return n;const r=n.slice(0,1),l=n.slice(-(g-2));return[...r,{label:"...",disabled:!0},...l]})();return e.jsx("nav",{ref:L,className:`${O({size:y})} ${H||""}`,style:S,"aria-label":"breadcrumb",...I,children:e.jsx("ol",{className:s.list,children:v.map((r,l)=>{const o=l===v.length-1;return e.jsxs(C.Fragment,{children:[e.jsxs("li",{className:`${s.item} ${r.disabled?s.disabled:""} ${o?s.active:""}`,children:[r.icon&&e.jsx("span",{className:s.itemIcon,children:r.icon}),o||!r.href&&!r.onClick?e.jsx("span",{className:s.label,"aria-current":o?"page":void 0,children:r.label}):e.jsx("a",{href:r.disabled?void 0:r.href,className:s.link,onClick:_=>{if(r.disabled){_.preventDefault();return}r.onClick&&(_.preventDefault(),r.onClick())},"aria-current":o?"page":void 0,"aria-disabled":r.disabled||void 0,children:r.label})]}),!o&&e.jsx("li",{className:s.separator,"aria-hidden":"true",children:w})]},l)})})})});a.displayName="Breadcrumb";a.__docgenInfo={description:"",methods:[],displayName:"Breadcrumb",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"BreadcrumbItem"}],raw:"BreadcrumbItem[]"},description:""},separator:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"",defaultValue:{value:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.sepIcon}>
  <path d="m9 18 6-6-6-6" />
</svg>`,computed:!1}},maxItems:{required:!1,tsType:{name:"number"},description:""},color:{required:!1,tsType:{name:"string"},description:""},size:{defaultValue:{value:'"md"',computed:!1},required:!1}},composes:["VariantProps"]};const U={title:"Components/Breadcrumb",component:a,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},color:{control:"color"},maxItems:{control:"number"}},args:{items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Categories",href:"/products/categories"},{label:"Electronics",href:"/products/categories/electronics"}]}},t={},c={args:{items:[{label:"Home",href:"/",icon:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),e.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]})},{label:"Settings",href:"/settings",icon:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"3"}),e.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"})]})},{label:"Profile",href:"/settings/profile"}]}},i={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsx(a,{size:"sm",items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Electronics"}]}),e.jsx(a,{size:"md",items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Electronics"}]}),e.jsx(a,{size:"lg",items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Electronics"}]})]})},d={args:{separator:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{width:14,height:14,display:"block"},children:e.jsx("path",{d:"m7 4 8 8-8 8"})})}},m={args:{maxItems:3,items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Categories",href:"/products/categories"},{label:"Electronics",href:"/products/categories/electronics"},{label:"Smartphones",href:"/products/categories/electronics/smartphones"}]}},j=()=>alert("navigate"),u={args:{items:[{label:"Home",onClick:j},{label:"Dashboard",onClick:j},{label:"Analytics"}]}},p={args:{items:[{label:"Home",href:"/"},{label:"Products",href:"/products",disabled:!0},{label:"Electronics"}]}},b={args:{color:"#7c3aed"}},h={args:{items:[{label:"Home",href:"/"},{label:"Dashboard"}]}},f={args:{items:[{label:"Home",href:"/"},{label:"Product Catalog Management",href:"/products"},{label:"Electronics & Gadgets"}]}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      href: "/",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
    }, {
      label: "Settings",
      href: "/settings",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
    }, {
      label: "Profile",
      href: "/settings/profile"
    }]
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <Breadcrumb size="sm" items={[{
      label: "Home",
      href: "/"
    }, {
      label: "Products",
      href: "/products"
    }, {
      label: "Electronics"
    }]} />
      <Breadcrumb size="md" items={[{
      label: "Home",
      href: "/"
    }, {
      label: "Products",
      href: "/products"
    }, {
      label: "Electronics"
    }]} />
      <Breadcrumb size="lg" items={[{
      label: "Home",
      href: "/"
    }, {
      label: "Products",
      href: "/products"
    }, {
      label: "Electronics"
    }]} />
    </div>
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    separator: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
      width: 14,
      height: 14,
      display: "block"
    }}>
        <path d="m7 4 8 8-8 8" />
      </svg>
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    maxItems: 3,
    items: [{
      label: "Home",
      href: "/"
    }, {
      label: "Products",
      href: "/products"
    }, {
      label: "Categories",
      href: "/products/categories"
    }, {
      label: "Electronics",
      href: "/products/categories/electronics"
    }, {
      label: "Smartphones",
      href: "/products/categories/electronics/smartphones"
    }]
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      onClick: handleClick
    }, {
      label: "Dashboard",
      onClick: handleClick
    }, {
      label: "Analytics"
    }]
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      href: "/"
    }, {
      label: "Products",
      href: "/products",
      disabled: true
    }, {
      label: "Electronics"
    }]
  }
}`,...p.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    color: "#7c3aed"
  }
}`,...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      href: "/"
    }, {
      label: "Dashboard"
    }]
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      href: "/"
    }, {
      label: "Product Catalog Management",
      href: "/products"
    }, {
      label: "Electronics & Gadgets"
    }]
  }
}`,...f.parameters?.docs?.source}}};const X=["Default","WithIcons","Sizes","WithCustomSeparator","Collapsed","WithOnClick","DisabledItem","CustomColor","TwoItems","LongLabels"];export{m as Collapsed,b as CustomColor,t as Default,p as DisabledItem,f as LongLabels,i as Sizes,h as TwoItems,d as WithCustomSeparator,c as WithIcons,u as WithOnClick,X as __namedExportsOrder,U as default};
