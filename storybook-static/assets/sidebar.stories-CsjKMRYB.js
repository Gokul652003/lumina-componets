import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as l}from"./iframe-BlJgP5YJ.js";import"./preload-helper-PPVm8Dsz.js";const E="_sidebar_1m3qg_1",M="_inner_1m3qg_11",U="_header_1m3qg_19",$="_nav_1m3qg_30",W="_footer_1m3qg_39",D="_item_1m3qg_49",V="_active_1m3qg_74",O="_disabled_1m3qg_78",P="_itemIcon_1m3qg_83",G="_itemLabel_1m3qg_96",J="_badge_1m3qg_105",K="_toggleBtn_1m3qg_118",Q="_toggleIcon_1m3qg_147",X="_collapsed_1m3qg_154",Y="_hoverExpanded_1m3qg_176",Z="_bordered_1m3qg_199",s={sidebar:E,inner:M,header:U,nav:$,footer:W,item:D,active:V,disabled:O,itemIcon:P,itemLabel:G,badge:J,toggleBtn:K,toggleIcon:Q,collapsed:X,hoverExpanded:Y,bordered:Z},n=({icon:o,label:i,active:d,disabled:r,onClick:m,badge:c,className:t})=>e.jsxs("button",{type:"button",className:`${s.item} ${d?s.active:""} ${r?s.disabled:""} ${t||""}`,onClick:r?void 0:m,disabled:r,"aria-current":d?"page":void 0,children:[o&&e.jsx("span",{className:s.itemIcon,children:o}),e.jsx("span",{className:s.itemLabel,children:i}),c&&e.jsx("span",{className:s.badge,children:c})]});n.displayName="SidebarItem";const y=({collapsed:o,defaultCollapsed:i=!1,onCollapsedChange:d,hoverable:r=!1,hoverDelay:m=300,width:c=260,collapsedWidth:t=60,header:S,footer:I,children:q,className:N,style:T,toggleButton:z=!0})=>{const v=o!==void 0,[w,L]=l.useState(i),p=v?o:w,[H,_]=l.useState(!1),j=l.useRef(void 0),R=p&&r&&H,C=p&&!R,F=l.useCallback(()=>{const k=!p;v||L(k),d?.(k)},[p,v,d]),B=l.useCallback(()=>{j.current&&clearTimeout(j.current),_(!0)},[]),A=l.useCallback(()=>{j.current=setTimeout(()=>_(!1),m)},[m]);return e.jsxs("aside",{className:`${s.sidebar} ${C?s.collapsed:""} ${R?s.hoverExpanded:""} ${s.bordered} ${N||""}`,style:{...T,width:C?t:c},"aria-label":"Sidebar",onMouseEnter:r?B:void 0,onMouseLeave:r?A:void 0,children:[e.jsxs("div",{className:s.inner,children:[S&&e.jsx("div",{className:s.header,children:S}),e.jsx("nav",{className:s.nav,children:q}),I&&e.jsx("div",{className:s.footer,children:I})]}),z&&e.jsx("button",{type:"button",className:s.toggleBtn,onClick:F,"aria-label":p?"Expand sidebar":"Collapse sidebar",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:s.toggleIcon,style:{transform:p?"rotate(180deg)":"rotate(0deg)"},children:e.jsx("path",{d:"m9 18 6-6-6-6"})})})]})};y.displayName="Sidebar";n.__docgenInfo={description:"",methods:[],displayName:"SidebarItem",props:{icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},label:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},active:{required:!1,tsType:{name:"boolean"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},badge:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};y.__docgenInfo={description:"",methods:[],displayName:"Sidebar",props:{collapsed:{required:!1,tsType:{name:"boolean"},description:""},defaultCollapsed:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onCollapsedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(collapsed: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"collapsed"}],return:{name:"void"}}},description:""},hoverable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},hoverDelay:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"300",computed:!1}},width:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"260",computed:!1}},collapsedWidth:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"60",computed:!1}},header:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},footer:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},toggleButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}}}};const se={title:"Components/Sidebar",component:y,tags:["autodocs"],argTypes:{collapsed:{control:"boolean"},defaultCollapsed:{control:"boolean"},hoverable:{control:"boolean"},hoverDelay:{control:"number"},width:{control:"number"},collapsedWidth:{control:"number"},toggleButton:{control:"boolean"}},decorators:[o=>e.jsxs("div",{style:{height:450,display:"flex",border:"1px solid var(--color-slate-200)",borderRadius:8,overflow:"hidden"},children:[e.jsx(o,{}),e.jsx("div",{style:{flex:1,padding:32,background:"#F8FAFC",color:"var(--color-slate-400)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14},children:"Main Content"})]})]},a=()=>e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),e.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]}),b={args:{header:e.jsx("strong",{style:{fontSize:16},children:"Logo"}),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{icon:e.jsx(a,{}),label:"Home",active:!0}),e.jsx(n,{icon:e.jsx(a,{}),label:"Inbox",badge:"12"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Users"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Settings",disabled:!0})]}),footer:e.jsx("span",{style:{fontSize:13,color:"var(--color-slate-400)"},children:"© 2024"})}},u={args:{defaultCollapsed:!0,header:e.jsx("strong",{style:{fontSize:14},children:"L"}),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{icon:e.jsx(a,{}),label:"Home",active:!0}),e.jsx(n,{icon:e.jsx(a,{}),label:"Inbox",badge:"12"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Users"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Settings"})]})}},g={args:{header:e.jsx("strong",{style:{fontSize:16},children:"Menu"}),children:e.jsx(e.Fragment,{children:["Dashboard","Analytics","Orders","Products","Customers","Reports","Settings"].map((o,i)=>e.jsx(n,{icon:e.jsx(a,{}),label:o,active:i===0},o))})}},h={args:{toggleButton:!1,header:e.jsx("strong",{style:{fontSize:16},children:"Logo"}),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{icon:e.jsx(a,{}),label:"Home",active:!0}),e.jsx(n,{icon:e.jsx(a,{}),label:"Inbox"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Users"})]})}},f={args:{defaultCollapsed:!0,hoverable:!0,hoverDelay:200,header:e.jsx("strong",{style:{fontSize:14},children:"L"}),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{icon:e.jsx(a,{}),label:"Home",active:!0}),e.jsx(n,{icon:e.jsx(a,{}),label:"Inbox",badge:"12"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Users"}),e.jsx(n,{icon:e.jsx(a,{}),label:"Settings"})]})}},x={render:function(){const[i,d]=l.useState(!1),[r,m]=l.useState("home"),c=[{key:"home",label:"Home"},{key:"inbox",label:"Inbox",badge:"5"},{key:"users",label:"Users"},{key:"reports",label:"Reports"},{key:"settings",label:"Settings"}];return e.jsxs("div",{style:{height:450,display:"flex",border:"1px solid var(--color-slate-200)",borderRadius:8,overflow:"hidden"},children:[e.jsx(y,{collapsed:i,onCollapsedChange:d,header:e.jsx("strong",{style:{fontSize:16},children:"App"}),children:c.map(t=>e.jsx(n,{icon:e.jsx(a,{}),label:t.label,active:r===t.key,badge:t.badge,onClick:()=>m(t.key)},t.key))}),e.jsxs("div",{style:{flex:1,padding:32,background:"#F8FAFC",color:"var(--color-slate-600)",fontSize:14},children:[e.jsx("h2",{style:{margin:0,marginBottom:8,fontSize:20,fontWeight:600},children:c.find(t=>t.key===r)?.label}),e.jsx("p",{style:{margin:0},children:"Selected section content goes here."})]})]})}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    header: <strong style={{
      fontSize: 16
    }}>Logo</strong>,
    children: <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" badge="12" />
        <SidebarItem icon={<Icon />} label="Users" />
        <SidebarItem icon={<Icon />} label="Settings" disabled />
      </>,
    footer: <span style={{
      fontSize: 13,
      color: "var(--color-slate-400)"
    }}>© 2024</span>
  }
}`,...b.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    defaultCollapsed: true,
    header: <strong style={{
      fontSize: 14
    }}>L</strong>,
    children: <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" badge="12" />
        <SidebarItem icon={<Icon />} label="Users" />
        <SidebarItem icon={<Icon />} label="Settings" />
      </>
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    header: <strong style={{
      fontSize: 16
    }}>Menu</strong>,
    children: <>
        {["Dashboard", "Analytics", "Orders", "Products", "Customers", "Reports", "Settings"].map((label, i) => <SidebarItem key={label} icon={<Icon />} label={label} active={i === 0} />)}
      </>
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    toggleButton: false,
    header: <strong style={{
      fontSize: 16
    }}>Logo</strong>,
    children: <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" />
        <SidebarItem icon={<Icon />} label="Users" />
      </>
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    defaultCollapsed: true,
    hoverable: true,
    hoverDelay: 200,
    header: <strong style={{
      fontSize: 14
    }}>L</strong>,
    children: <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" badge="12" />
        <SidebarItem icon={<Icon />} label="Users" />
        <SidebarItem icon={<Icon />} label="Settings" />
      </>
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [collapsed, setCollapsed] = React.useState(false);
    const [active, setActive] = React.useState("home");
    const items = [{
      key: "home",
      label: "Home"
    }, {
      key: "inbox",
      label: "Inbox",
      badge: "5"
    }, {
      key: "users",
      label: "Users"
    }, {
      key: "reports",
      label: "Reports"
    }, {
      key: "settings",
      label: "Settings"
    }];
    return <div style={{
      height: 450,
      display: "flex",
      border: "1px solid var(--color-slate-200)",
      borderRadius: 8,
      overflow: "hidden"
    }}>
        <Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed} header={<strong style={{
        fontSize: 16
      }}>App</strong>}>
          {items.map(item => <SidebarItem key={item.key} icon={<Icon />} label={item.label} active={active === item.key} badge={item.badge} onClick={() => setActive(item.key)} />)}
        </Sidebar>
        <div style={{
        flex: 1,
        padding: 32,
        background: "#F8FAFC",
        color: "var(--color-slate-600)",
        fontSize: 14
      }}>
          <h2 style={{
          margin: 0,
          marginBottom: 8,
          fontSize: 20,
          fontWeight: 600
        }}>{items.find(i => i.key === active)?.label}</h2>
          <p style={{
          margin: 0
        }}>Selected section content goes here.</p>
        </div>
      </div>;
  }
}`,...x.parameters?.docs?.source}}};const oe=["Default","Collapsed","ManyItems","WithoutToggle","Hoverable","Interactive"];export{u as Collapsed,b as Default,f as Hoverable,x as Interactive,g as ManyItems,h as WithoutToggle,oe as __namedExportsOrder,se as default};
