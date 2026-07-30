import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as o}from"./iframe-BlJgP5YJ.js";import{r as B}from"./index-DkuKvxhx.js";import{c as F}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bg4Ms_WD.js";const z="_wrapper_1cwhc_1",T="_overlay_1cwhc_8",N="_overlayVisible_1cwhc_16",V="_drawer_1cwhc_20",$="_header_1cwhc_29",A="_title_1cwhc_38",I="_closeBtn_1cwhc_44",q="_body_1cwhc_66",P="_footer_1cwhc_72",W="_left_1cwhc_82",G="_open_1cwhc_88",J="_sm_1cwhc_91",K="_md_1cwhc_94",Q="_lg_1cwhc_97",U="_right_1cwhc_101",X="_top_1cwhc_120",Y="_bottom_1cwhc_139",s={wrapper:z,overlay:T,overlayVisible:N,drawer:V,header:$,title:A,closeBtn:I,body:q,footer:P,left:W,open:G,sm:J,md:K,lg:Q,right:U,top:X,bottom:Y},Z=F(s.drawer,{variants:{placement:{left:s.left,right:s.right,top:s.top,bottom:s.bottom},size:{sm:s.sm,md:s.md,lg:s.lg}},defaultVariants:{placement:"right",size:"md"}}),l=({open:r,onClose:n,placement:t="right",size:d="md",title:c,children:x,footer:i,closeOnOverlay:R=!0,closeOnEsc:C=!0,showCloseButton:k=!0,preventScroll:O=!0,className:L,style:M})=>{const[v,S]=o.useState(!1),[j,_]=o.useState(!1),D=o.useRef(null);o.useEffect(()=>{r?S(!0):_(!1)},[r]),o.useEffect(()=>{v&&r&&requestAnimationFrame(()=>{D.current?.getBoundingClientRect(),_(!0)})},[v,r]);const E=o.useCallback(()=>{r||S(!1)},[r]);return o.useEffect(()=>{if(!C||!r)return;const p=H=>{H.key==="Escape"&&n()};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[C,r,n]),o.useEffect(()=>{if(!O||!r)return;const p=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=p}},[O,r]),v?B.createPortal(e.jsxs("div",{className:s.wrapper,children:[e.jsx("div",{className:`${s.overlay} ${j?s.overlayVisible:""}`,onClick:R?n:void 0}),e.jsxs("div",{ref:D,className:`${Z({placement:t,size:d})} ${j?s.open:""} ${L||""}`,style:M,role:"dialog","aria-modal":"true","aria-label":typeof c=="string"?c:"Drawer",onTransitionEnd:E,children:[e.jsxs("div",{className:s.header,children:[c&&e.jsx("div",{className:s.title,children:c}),k&&e.jsx("button",{type:"button",className:s.closeBtn,onClick:n,"aria-label":"Close drawer",children:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",width:16,height:16,children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})})]}),e.jsx("div",{className:s.body,children:x}),i&&e.jsx("div",{className:s.footer,children:i})]})]}),document.body):null};l.displayName="Drawer";const le={title:"Components/Drawer",component:l,tags:["autodocs"],argTypes:{placement:{control:"select",options:["left","right","top","bottom"]},size:{control:"select",options:["sm","md","lg"]},open:{control:"boolean"},title:{control:"text"},closeOnOverlay:{control:"boolean"},closeOnEsc:{control:"boolean"},showCloseButton:{control:"boolean"},preventScroll:{control:"boolean"}},args:{title:"Drawer Title"}},a={padding:"8px 20px",border:"none",borderRadius:6,background:"var(--color-blue-500)",color:"white",cursor:"pointer"},u={render:function(){const[n,t]=o.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Right"}),e.jsx(l,{open:n,onClose:()=>t(!1),placement:"right",title:"Right Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)",lineHeight:1.6},children:"Content for the right drawer."})})]})}},m={render:function(){const[n,t]=o.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Left"}),e.jsx(l,{open:n,onClose:()=>t(!1),placement:"left",title:"Left Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)",lineHeight:1.6},children:"Content for the left drawer."})})]})}},h={render:function(){const[n,t]=o.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Top"}),e.jsx(l,{open:n,onClose:()=>t(!1),placement:"top",title:"Top Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)",lineHeight:1.6},children:"Content for the top drawer."})})]})}},f={render:function(){const[n,t]=o.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Bottom"}),e.jsx(l,{open:n,onClose:()=>t(!1),placement:"bottom",title:"Bottom Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)",lineHeight:1.6},children:"Content for the bottom drawer."})})]})}},w={render:function(){const[n,t]=o.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open with Footer"}),e.jsx(l,{open:n,onClose:()=>t(!1),title:"Drawer with Footer",footer:e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t(!1),style:{padding:"8px 20px",border:"1px solid var(--color-slate-200)",borderRadius:6,background:"white",cursor:"pointer"},children:"Cancel"}),e.jsx("button",{onClick:()=>t(!1),style:{padding:"8px 20px",border:"none",borderRadius:6,background:"var(--color-blue-500)",color:"white",cursor:"pointer"},children:"Save"})]}),children:e.jsx("p",{style:{color:"var(--color-slate-600)",lineHeight:1.6},children:"Drawer with action buttons in the footer."})})]})}},b={render:function(){const[n,t]=o.useState(!1),[d,c]=o.useState(!1),[x,i]=o.useState(!1);return e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Small"}),e.jsx("button",{onClick:()=>c(!0),style:a,children:"Open Medium"}),e.jsx("button",{onClick:()=>i(!0),style:a,children:"Open Large"}),e.jsx(l,{open:n,onClose:()=>t(!1),size:"sm",title:"Small Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)"},children:"Small drawer content."})}),e.jsx(l,{open:d,onClose:()=>c(!1),size:"md",title:"Medium Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)"},children:"Medium drawer content."})}),e.jsx(l,{open:x,onClose:()=>i(!1),size:"lg",title:"Large Drawer",children:e.jsx("p",{style:{color:"var(--color-slate-600)"},children:"Large drawer content."})})]})}},g={render:function(){const[n,t]=o.useState(!1);return e.jsxs("div",{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Drawer"}),e.jsx(l,{open:n,onClose:()=>t(!1),title:"Interactive Drawer",footer:e.jsx("button",{onClick:()=>t(!1),style:a,children:"Close"}),children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16,color:"var(--color-slate-600)",lineHeight:1.6},children:[e.jsx("p",{children:"This drawer demonstrates the interactive pattern with open/close state, header, body, and footer."}),e.jsx("p",{children:"Click the overlay, press Escape, or use the close button to dismiss."})]})})]})}},y={render:function(){const[n,t]=o.useState(!1);return e.jsxs("div",{children:[e.jsx("button",{onClick:()=>t(!0),style:a,children:"Open Long Content"}),e.jsx(l,{open:n,onClose:()=>t(!1),title:"Long Content",children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16,color:"var(--color-slate-600)",lineHeight:1.6},children:Array.from({length:20},(d,c)=>e.jsxs("p",{children:["Paragraph ",c+1,": Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."]},c))})})]})}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Right</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="right" title="Right Drawer">
          <p style={{
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>Content for the right drawer.</p>
        </Drawer>
      </>;
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Left</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="left" title="Left Drawer">
          <p style={{
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>Content for the left drawer.</p>
        </Drawer>
      </>;
  }
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Top</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="top" title="Top Drawer">
          <p style={{
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>Content for the top drawer.</p>
        </Drawer>
      </>;
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Bottom</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="bottom" title="Bottom Drawer">
          <p style={{
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>Content for the bottom drawer.</p>
        </Drawer>
      </>;
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open with Footer</button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Drawer with Footer" footer={<>
              <button onClick={() => setOpen(false)} style={{
          padding: "8px 20px",
          border: "1px solid var(--color-slate-200)",
          borderRadius: 6,
          background: "white",
          cursor: "pointer"
        }}>Cancel</button>
              <button onClick={() => setOpen(false)} style={{
          padding: "8px 20px",
          border: "none",
          borderRadius: 6,
          background: "var(--color-blue-500)",
          color: "white",
          cursor: "pointer"
        }}>Save</button>
            </>}>
          <p style={{
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>Drawer with action buttons in the footer.</p>
        </Drawer>
      </>;
  }
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [openSm, setOpenSm] = React.useState(false);
    const [openMd, setOpenMd] = React.useState(false);
    const [openLg, setOpenLg] = React.useState(false);
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <button onClick={() => setOpenSm(true)} style={btnStyle}>Open Small</button>
        <button onClick={() => setOpenMd(true)} style={btnStyle}>Open Medium</button>
        <button onClick={() => setOpenLg(true)} style={btnStyle}>Open Large</button>
        <Drawer open={openSm} onClose={() => setOpenSm(false)} size="sm" title="Small Drawer">
          <p style={{
          color: "var(--color-slate-600)"
        }}>Small drawer content.</p>
        </Drawer>
        <Drawer open={openMd} onClose={() => setOpenMd(false)} size="md" title="Medium Drawer">
          <p style={{
          color: "var(--color-slate-600)"
        }}>Medium drawer content.</p>
        </Drawer>
        <Drawer open={openLg} onClose={() => setOpenLg(false)} size="lg" title="Large Drawer">
          <p style={{
          color: "var(--color-slate-600)"
        }}>Large drawer content.</p>
        </Drawer>
      </div>;
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <div>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Drawer</button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Interactive Drawer" footer={<button onClick={() => setOpen(false)} style={btnStyle}>Close</button>}>
          <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>
            <p>This drawer demonstrates the interactive pattern with open/close state, header, body, and footer.</p>
            <p>Click the overlay, press Escape, or use the close button to dismiss.</p>
          </div>
        </Drawer>
      </div>;
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <div>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Long Content</button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Long Content">
          <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          color: "var(--color-slate-600)",
          lineHeight: 1.6
        }}>
            {Array.from({
            length: 20
          }, (_, i) => <p key={i}>Paragraph {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>)}
          </div>
        </Drawer>
      </div>;
  }
}`,...y.parameters?.docs?.source}}};const ae=["Right","Left","Top","Bottom","WithFooter","Sizes","Interactive","LongContent"];export{f as Bottom,g as Interactive,m as Left,y as LongContent,u as Right,b as Sizes,h as Top,w as WithFooter,ae as __namedExportsOrder,le as default};
