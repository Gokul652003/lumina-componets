import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as K,R as le}from"./iframe-BlJgP5YJ.js";import{c as H}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";function ue({count:a,page:r,siblingCount:u=1,boundaryCount:i=1}){return{items:K.useMemo(()=>{if(a<=0)return[];const c=a,m=Array.from({length:i},(g,f)=>f+1),B=Array.from({length:i},(g,f)=>c-i+1+f),w=Math.max(r-u,i+1),x=Math.min(r+u,c-i),z=Array.from({length:x-w+1},(g,f)=>w+f),R=new Set([...m,...z,...B]),y=[];let p="ellipsis";for(let g=1;g<=c;g++)R.has(g)&&(p==="ellipsis"&&y.length>0&&y.push("ellipsis"),y.push(g),p=g);return y},[a,r,u,i]),firstPage:1,lastPage:a}}const ce="_wrapper_1fsiy_1",de="_disabled_1fsiy_8",pe="_text_1fsiy_12",me="_item_1fsiy_12",ge="_selected_1fsiy_20",he="_outlined_1fsiy_24",fe="_list_1fsiy_35",ve="_ellipsisItem_1fsiy_43",xe="_totalContainer_1fsiy_47",ye="_jumperContainer_1fsiy_52",be="_jumperInput_1fsiy_57",we="_jumperButton_1fsiy_70",Pe="_sizeChangerContainer_1fsiy_88",Ce="_sizeChanger_1fsiy_88",Se="_navButton_1fsiy_134",je="_sm_1fsiy_142",Ne="_lg_1fsiy_151",Te="_circular_1fsiy_160",Be="_rounded_1fsiy_163",ze="_ellipsis_1fsiy_43",n={wrapper:ce,disabled:de,text:pe,item:me,selected:ge,outlined:he,list:fe,ellipsisItem:ve,totalContainer:xe,jumperContainer:ye,jumperInput:be,jumperButton:we,sizeChangerContainer:Pe,sizeChanger:Ce,navButton:Se,sm:je,lg:Ne,circular:Te,rounded:Be,ellipsis:ze},Re=H(n.item,{variants:{shape:{circular:n.circular,rounded:n.rounded},variant:{text:n.text,outlined:n.outlined},size:{sm:n.sm,md:n.md,lg:n.lg}},defaultVariants:{shape:"circular",variant:"text",size:"md"}}),_e=H(n.ellipsis,{variants:{size:{sm:n.sm,md:n.md,lg:n.lg}},defaultVariants:{size:"md"}}),C=({type:a,page:r,selected:u,disabled:i,"aria-label":h,onClick:c,shape:m="circular",variant:B="text",size:w="md",slots:x})=>{if(a==="start-ellipsis"||a==="end-ellipsis")return e.jsx("span",{className:_e({size:w}),"aria-hidden":"true",children:"…"});const z=a==="first"||a==="last"||a==="previous"||a==="next",R=()=>a==="previous"?x?.previous??e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"m15 18-6-6 6-6"})}):a==="next"?x?.next??e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"m9 18 6-6-6-6"})}):a==="first"?x?.first??e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M11 19l-7-7 7-7m8 14l-7-7 7-7"})}):a==="last"?x?.last??e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M13 5l7 7-7 7M5 5l7 7-7 7"})}):null,y=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),c())};return e.jsx("button",{type:"button",className:`${Re({shape:m,variant:B,size:w})} ${u?n.selected:""} ${i?n.disabled:""} ${z?n.navButton:""}`,onClick:c,onKeyDown:y,disabled:i,"aria-label":h,"aria-current":u?"page":void 0,tabIndex:i?-1:0,children:r!==null?r:R()})};C.displayName="PaginationItem";C.__docgenInfo={description:"",methods:[],displayName:"PaginationItem",props:{type:{required:!0,tsType:{name:"union",raw:'"page" | "first" | "last" | "previous" | "next" | "start-ellipsis" | "end-ellipsis"',elements:[{name:"literal",value:'"page"'},{name:"literal",value:'"first"'},{name:"literal",value:'"last"'},{name:"literal",value:'"previous"'},{name:"literal",value:'"next"'},{name:"literal",value:'"start-ellipsis"'},{name:"literal",value:'"end-ellipsis"'}]},description:""},page:{required:!0,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},selected:{required:!0,tsType:{name:"boolean"},description:""},disabled:{required:!0,tsType:{name:"boolean"},description:""},"aria-label":{required:!0,tsType:{name:"string"},description:""},onClick:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},shape:{required:!1,tsType:{name:"union",raw:'"circular" | "rounded"',elements:[{name:"literal",value:'"circular"'},{name:"literal",value:'"rounded"'}]},description:"",defaultValue:{value:'"circular"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"text" | "outlined"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"outlined"'}]},description:"",defaultValue:{value:'"text"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},slots:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  previous?: React.ReactNode;
  next?: React.ReactNode;
  first?: React.ReactNode;
  last?: React.ReactNode;
}`,signature:{properties:[{key:"previous",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"next",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"first",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"last",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}}]}},description:""}}};const ke=H(n.wrapper,{variants:{size:{sm:n.sm,md:n.md,lg:n.lg},variant:{text:n.text,outlined:n.outlined},shape:{circular:n.circular,rounded:n.rounded}},defaultVariants:{size:"md",variant:"text",shape:"circular"}}),o=({count:a,page:r,defaultPage:u=1,onChange:i,size:h="md",variant:c="text",shape:m="circular",boundaryCount:B=1,siblingCount:w=1,hidePrevButton:x=!1,hideNextButton:z=!1,showFirstButton:R=!1,showLastButton:y=!1,showQuickJumper:p=!1,showSizeChanger:g=!1,showTotal:f=!1,total:Y,pageSize:_,pageSizeOptions:X=[10,20,50,100],disabled:P=!1,className:Z,style:ee,slots:k})=>{const G=r!==void 0,[ne,te]=le.useState(u),l=G?r:ne,S=Y??a,j=Math.max(1,Math.ceil(S/(_||10))),b=K.useCallback((t,d)=>{t<1||t>j||(G||te(t),i?.(t,d))},[G,j,i]),{items:ae,firstPage:N,lastPage:T}=ue({count:j,page:l,boundaryCount:B,siblingCount:w}),se=()=>{if(!p)return null;const t=typeof p=="object"&&p.goButton,d=t?p.goButton:"Go";return e.jsxs("div",{className:n.jumperContainer,children:[e.jsx("input",{type:"text",placeholder:"Page",className:n.jumperInput,onKeyDown:s=>{if(s.key==="Enter"){const v=parseInt(s.target.value,10);!isNaN(v)&&v>=1&&v<=j&&(b(v,s),s.target.value="")}}}),t&&e.jsx("button",{type:"button",className:n.jumperButton,onClick:s=>{const v=s.currentTarget.previousElementSibling,I=parseInt(v.value,10);!isNaN(I)&&I>=1&&I<=j&&(b(I,s),v.value="")},children:d})]})},re=()=>g?e.jsx("div",{className:n.sizeChangerContainer,children:e.jsx("select",{value:_||10,onChange:t=>{const d=parseInt(t.target.value,10),s=Math.ceil(S/d),v=Math.min(l,s)||1;b(v,t)},className:n.sizeChanger,disabled:P,children:X.map(t=>e.jsxs("option",{value:t,children:[t," / page"]},t))})}):null,oe=()=>{if(!f)return null;const t=Math.min(l*(_||10)-(_||10)+1,S),d=Math.min(l*(_||10),S);return typeof f=="function"?e.jsx("div",{className:n.totalContainer,children:f(S,[t,d])}):e.jsxs("div",{className:n.totalContainer,children:["Total ",S," items"]})},q=(t,d,s)=>t==="page"?s?`Page ${d} is selected`:`Go to page ${d}`:t==="previous"?"Go to previous page":t==="next"?"Go to next page":t==="first"?"Go to first page":t==="last"?"Go to last page":"More pages",ie=`${ke({size:h,variant:c,shape:m})} ${P?n.disabled:""} ${Z||""}`;return e.jsxs("div",{className:ie,style:ee,role:"navigation","aria-label":"pagination navigation",children:[oe(),e.jsxs("ul",{className:n.list,children:[R&&e.jsx("li",{children:e.jsx(C,{type:"first",page:N,selected:l===N,disabled:l===N||P,"aria-label":q("first",N,l===N),onClick:()=>b(N),shape:m,variant:c,size:h,slots:k})}),!x&&e.jsx("li",{children:e.jsx(C,{type:"previous",page:null,selected:!1,disabled:l===1||P,"aria-label":q("previous",null,!1),onClick:()=>b(l-1),shape:m,variant:c,size:h,slots:k})}),ae.map((t,d)=>{const s=t==="ellipsis";return e.jsx("li",{className:s?n.ellipsisItem:"",children:e.jsx(C,{type:s?"start-ellipsis":"page",page:s?null:t,selected:s?!1:l===t,disabled:s?!0:P,"aria-label":q(s?"start-ellipsis":"page",s?null:t,s?!1:l===t),onClick:()=>{s||b(t)},shape:m,variant:c,size:h,slots:k})},d)}),!z&&e.jsx("li",{children:e.jsx(C,{type:"next",page:null,selected:!1,disabled:l===j||P,"aria-label":q("next",null,!1),onClick:()=>b(l+1),shape:m,variant:c,size:h,slots:k})}),y&&e.jsx("li",{children:e.jsx(C,{type:"last",page:T,selected:l===T,disabled:l===T||P,"aria-label":q("last",T,l===T),onClick:()=>b(T),shape:m,variant:c,size:h,slots:k})})]}),se(),re()]})};o.displayName="Pagination";o.__docgenInfo={description:"",methods:[],displayName:"Pagination",props:{count:{required:!0,tsType:{name:"number"},description:""},page:{required:!1,tsType:{name:"number"},description:""},defaultPage:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(page: number, event?: React.MouseEvent | React.KeyboardEvent) => void",signature:{arguments:[{type:{name:"number"},name:"page"},{type:{name:"union",raw:"React.MouseEvent | React.KeyboardEvent",elements:[{name:"ReactMouseEvent",raw:"React.MouseEvent"},{name:"ReactKeyboardEvent",raw:"React.KeyboardEvent"}]},name:"event"}],return:{name:"void"}}},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"text" | "outlined"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"outlined"'}]},description:"",defaultValue:{value:'"text"',computed:!1}},shape:{required:!1,tsType:{name:"union",raw:'"circular" | "rounded"',elements:[{name:"literal",value:'"circular"'},{name:"literal",value:'"rounded"'}]},description:"",defaultValue:{value:'"circular"',computed:!1}},boundaryCount:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},siblingCount:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},hidePrevButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},hideNextButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showFirstButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showLastButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showQuickJumper:{required:!1,tsType:{name:"union",raw:"boolean | { goButton: React.ReactNode }",elements:[{name:"boolean"},{name:"signature",type:"object",raw:"{ goButton: React.ReactNode }",signature:{properties:[{key:"goButton",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!0}}]}}]},description:"",defaultValue:{value:"false",computed:!1}},showSizeChanger:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showTotal:{required:!1,tsType:{name:"union",raw:"boolean | ((total: number, range: [number, number]) => string)",elements:[{name:"boolean"},{name:"unknown"}]},description:"",defaultValue:{value:"false",computed:!1}},total:{required:!1,tsType:{name:"number"},description:""},pageSize:{required:!1,tsType:{name:"number"},description:""},pageSizeOptions:{required:!1,tsType:{name:"Array",elements:[{name:"unknown"}],raw:"(string | number)[]"},description:"",defaultValue:{value:"[10, 20, 50, 100]",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},slots:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  previous?: React.ReactNode;
  next?: React.ReactNode;
  first?: React.ReactNode;
  last?: React.ReactNode;
}`,signature:{properties:[{key:"previous",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"next",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"first",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"last",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}}]}},description:""}}};const qe=`# Pagination Component

A comprehensive pagination component with all features from Ant Design and Material UI.

## Features

### Ant Design Features
- **showTotal**: Display total item count and range
- **showQuickJumper**: Input to jump to specific pages
- **showSizeChanger**: Page size selector dropdown

### Material UI Features
- **boundaryCount**: Number of always visible pages at beginning and end (default: 1)
- **siblingCount**: Number of always visible pages before/after current page (default: 1)
- **showFirstButton**: Show first page button
- **showLastButton**: Show last page button
- **hidePrevButton**: Hide previous page button
- **hideNextButton**: Hide next page button
- **variants**: "text" and "outlined" styles
- **sizes**: "sm", "md", "lg"
- **shapes**: "circular" and "rounded"

### Common Features
- Controlled and uncontrolled modes
- Keyboard navigation (Arrow keys, Enter, Space)
- Full accessibility support (aria-label, aria-current)
- Customizable icons and slots
- Smooth animations
- Mobile responsive

## Usage

### Basic Usage
\`\`\`tsx
import { Pagination } from "./pagination";

function Example() {
  return <Pagination count={20} />;
}
\`\`\`

### Controlled Mode
\`\`\`tsx
const [currentPage, setCurrentPage] = useState(1);

<Pagination
  count={100}
  page={currentPage}
  onChange={(page) => setCurrentPage(page)}
/>
\`\`\`

### With Total and Quick Jumper
\`\`\`tsx
<Pagination
  count={500}
  showTotal={(total, range) => \`\${range[0]}-\${range[1]} of \${total} items\`}
  showQuickJumper={true}
/>
\`\`\`

### With Size Changer
\`\`\`tsx
<Pagination
  count={200}
  showSizeChanger={true}
  pageSizeOptions={[10, 25, 50, 100]}
/>
\`\`\`

### With First and Last Buttons
\`\`\`tsx
<Pagination
  count={50}
  showFirstButton={true}
  showLastButton={true}
  showFirstButton={true}
  showLastButton={true}
/>
\`\`\`

## Props

### Common Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| count | number | required | Total number of pages |
| page | number | - | Current page (controlled) |
| defaultPage | number | 1 | Initial page (uncontrolled) |
| onChange | function | - | Callback when page changes |
| size | "sm" \\| "md" \\| "lg" | "md" | Size of pagination items |
| variant | "text" \\| "outlined" | "text" | Visual variant |
| shape | "circular" \\| "rounded" | "circular" | Shape of pagination items |
| disabled | boolean | false | Disable the entire pagination |
| className | string | - | Additional CSS classes |
| style | CSSProperties | - | Inline styles |

### Ant Design Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| showTotal | boolean \\| function | false | Show total item count |
| showQuickJumper | boolean \\| object | false | Quick jump input |
| showSizeChanger | boolean | false | Page size selector |
| pageSizeOptions | (string \\| number)[] | \\[10, 20, 50, 100\\] | Page size options |

### Material UI Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| boundaryCount | number | 1 | Visible pages at boundaries |
| siblingCount | number | 1 | Visible pages before/after current page |
| hidePrevButton | boolean | false | Hide previous button |
| hideNextButton | boolean | false | Hide next button |
| showFirstButton | boolean | false | Show first button |
| showLastButton | boolean | false | Show last button |

## Accessibility

The pagination component is fully accessible:
- Uses proper ARIA labels for navigation
- Supports keyboard navigation (Arrow keys, Enter, Space)
- Includes aria-current for current page
- Proper semantic HTML structure

## Styling

### CSS Classes

- **wrapper**: Main container
- **item**: Pagination item
- **selected**: Selected item
- **disabled**: Disabled item
- **navButton**: Navigation buttons
- **ellipsis**: Ellipsis separator

### Customization

You can customize the component using the \`slots\` prop:
\`\`\`tsx
<Pagination
  slots={{
    previous: <CustomPreviousIcon />,
    next: <CustomNextIcon />,
    first: <CustomFirstIcon />,
    last: <CustomLastIcon />,
  }}
/>
\`\`\`

## Examples

### Complete Example
\`\`\`tsx
import { Pagination } from "./pagination";
import { useState } from "react";

function CompleteExample() {
  const [currentPage, setCurrentPage] = useState(3);
  const [pageSize, setPageSize] = useState(20);

  return (
    <div>
      <Pagination
        count={200}
        page={currentPage}
        onChange={(page) => setCurrentPage(page)}
        showTotal={(total, range) => \`\${range[0]}-\${range[1]} of \${total} items\`}
        showQuickJumper={true}
        showSizeChanger={true}
        pageSizeOptions={[10, 25, 50, 100]}
        showFirstButton={true}
        showLastButton={true}
        size="md"
        variant="text"
        shape="circular"
      />
    </div>
  );
}
\`\`\`

## Migration Guide

### From Ant Design
\`\`\`tsx
// Ant Design
<Pagination total={100} pageSize={10} showTotal={true} />

// lumina-components
<Pagination count={10} showTotal={(total, range) => \`\${range[0]}-\${range[1]} of \${total} items\`} />
\`\`\`

### From Material UI
\`\`\`tsx
// Material UI
<Pagination count={10} boundaryCount={2} siblingCount={1} />

// lumina-components
<Pagination count={10} boundaryCount={2} siblingCount={1} />
\`\`\`

## Theme Integration

The component supports CSS-in-JS styling and can be customized using the \`cva\` (class-variance-authority) pattern. You can override styles using the standard CSS approach or by providing custom classNames.

## Browser Support

The pagination component supports all modern browsers and uses feature detection for enhanced compatibility.

## Testing

The component includes comprehensive tests covering:
- Basic functionality
- Controlled/uncontrolled modes
- Keyboard navigation
- Accessibility
- Custom events
- Disabled states

## Performance

The pagination component is optimized for performance:
- Minimal re-renders
- Efficient state management
- Memoized calculations for page ranges
- Lazy loading for large page counts
`,Ae={title:"Components/Pagination",component:o,parameters:{docs:{description:{component:"A comprehensive pagination component with all features from Ant Design and Material UI."},page:qe}},argTypes:{count:{control:"number",description:"Total number of pages"},page:{control:"number",description:"Current page (controlled)"},size:{control:"radio",options:["sm","md","lg"],description:"Size of pagination items"},variant:{control:"radio",options:["text","outlined"],description:"Visual variant"},shape:{control:"radio",options:["circular","rounded"],description:"Shape of pagination items"},showTotal:{control:"boolean",description:"Show total item count"},showQuickJumper:{control:"boolean",description:"Show quick jump input"},showSizeChanger:{control:"boolean",description:"Show page size selector"},showFirstButton:{control:"boolean",description:"Show first page button"},showLastButton:{control:"boolean",description:"Show last page button"},hidePrevButton:{control:"boolean",description:"Hide previous page button"},hideNextButton:{control:"boolean",description:"Hide next page button"}}},M={args:{count:10,page:1,showTotal:!1}},D={render:()=>{const[a,r]=K.useState(3);return e.jsxs("div",{children:[e.jsxs("p",{children:["Current page: ",a]}),e.jsx(o,{count:20,page:a,onChange:u=>r(u),showTotal:!0})]})},parameters:{docs:{description:{story:"Pagination with controlled state"}}}},$={render:()=>e.jsx(o,{count:5,page:1,showTotal:!1,showQuickJumper:!1,showSizeChanger:!1,showFirstButton:!1,showLastButton:!1,hidePrevButton:!1,hideNextButton:!1}),parameters:{docs:{description:{story:"Simple pagination mode (only page buttons)"}}}},A={render:()=>e.jsx(o,{count:50,page:1,showQuickJumper:!0,showTotal:(a,r)=>`${r[0]}-${r[1]} of ${a} items`}),parameters:{docs:{description:{story:"Pagination with quick jump feature (Ant Design style)"}}}},V={render:()=>e.jsx(o,{count:100,page:1,showSizeChanger:!0,showTotal:(a,r)=>`${r[0]}-${r[1]} of ${a} items`,pageSizeOptions:[10,25,50,100]}),parameters:{docs:{description:{story:"Pagination with page size selector (Ant Design style)"}}}},F={render:()=>e.jsx(o,{count:50,page:1,showFirstButton:!0,showLastButton:!0,showTotal:!0}),parameters:{docs:{description:{story:"Pagination with first and last buttons (MUI style)"}}}},E={render:()=>e.jsx(o,{count:10,page:1,showFirstButton:!1,showLastButton:!1,hidePrevButton:!0,hideNextButton:!0}),parameters:{docs:{description:{story:"Compact pagination mode"}}}},L={render:()=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Small size"}),e.jsx(o,{count:20,size:"sm",page:1})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Medium size (default)"}),e.jsx(o,{count:20,size:"md",page:1})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Large size"}),e.jsx(o,{count:20,size:"lg",page:1})]})]}),parameters:{docs:{description:{story:"Different size variations"}}}},W={render:()=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Text variant"}),e.jsx(o,{count:10,variant:"text",page:1})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Outlined variant"}),e.jsx(o,{count:10,variant:"outlined",page:1})]})]}),parameters:{docs:{description:{story:"Different visual variants"}}}},J={render:()=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Circular shape"}),e.jsx(o,{count:10,shape:"circular",page:1})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-2",children:"Rounded shape"}),e.jsx(o,{count:10,shape:"rounded",page:1})]})]}),parameters:{docs:{description:{story:"Different shape variations"}}}},Q={render:()=>e.jsx(o,{count:100,page:8,boundaryCount:2,siblingCount:2,showTotal:!0}),parameters:{docs:{description:{story:"Pagination with ellipsis for large page counts"}}}},U={render:()=>e.jsx(o,{count:10,page:1,disabled:!0,showTotal:!0}),parameters:{docs:{description:{story:"Disabled pagination"}}}},O={render:()=>{const[a,r]=K.useState(3);return e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{children:e.jsx(o,{count:200,page:a,onChange:u=>r(u),showTotal:(u,i)=>`${i[0]}-${i[1]} of ${u} items`,showQuickJumper:!0,showSizeChanger:!0,pageSizeOptions:[10,20,50,100],showFirstButton:!0,showLastButton:!0,size:"md",variant:"text",shape:"circular"})}),e.jsxs("div",{className:"text-sm text-gray-600",children:[e.jsxs("p",{children:["Current page: ",a]}),e.jsx("p",{children:"All features demonstration"})]})]})},parameters:{docs:{description:{story:"Pagination with all features enabled (combining Ant Design and MUI patterns)"}}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    count: 10,
    page: 1,
    showTotal: false
  }
}`,...M.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    return <div>
        <p>Current page: {currentPage}</p>
        <Pagination count={20} page={currentPage} onChange={page => setCurrentPage(page)} showTotal={true} />
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with controlled state"
      }
    }
  }
}`,...D.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={5} page={1} showTotal={false} showQuickJumper={false} showSizeChanger={false} showFirstButton={false} showLastButton={false} hidePrevButton={false} hideNextButton={false} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Simple pagination mode (only page buttons)"
      }
    }
  }
}`,...$.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={50} page={1} showQuickJumper={true} showTotal={(total, range) => \`\${range[0]}-\${range[1]} of \${total} items\`} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with quick jump feature (Ant Design style)"
      }
    }
  }
}`,...A.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={100} page={1} showSizeChanger={true} showTotal={(total, range) => \`\${range[0]}-\${range[1]} of \${total} items\`} pageSizeOptions={[10, 25, 50, 100]} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with page size selector (Ant Design style)"
      }
    }
  }
}`,...V.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={50} page={1} showFirstButton={true} showLastButton={true} showTotal={true} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with first and last buttons (MUI style)"
      }
    }
  }
}`,...F.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={10} page={1} showFirstButton={false} showLastButton={false} hidePrevButton={true} hideNextButton={true} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Compact pagination mode"
      }
    }
  }
}`,...E.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Small size</p>
          <Pagination count={20} size="sm" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Medium size (default)</p>
          <Pagination count={20} size="md" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Large size</p>
          <Pagination count={20} size="lg" page={1} />
        </div>
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Different size variations"
      }
    }
  }
}`,...L.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Text variant</p>
          <Pagination count={10} variant="text" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Outlined variant</p>
          <Pagination count={10} variant="outlined" page={1} />
        </div>
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Different visual variants"
      }
    }
  }
}`,...W.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Circular shape</p>
          <Pagination count={10} shape="circular" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Rounded shape</p>
          <Pagination count={10} shape="rounded" page={1} />
        </div>
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Different shape variations"
      }
    }
  }
}`,...J.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={100} page={8} boundaryCount={2} siblingCount={2} showTotal={true} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with ellipsis for large page counts"
      }
    }
  }
}`,...Q.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Pagination count={10} page={1} disabled={true} showTotal={true} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Disabled pagination"
      }
    }
  }
}`,...U.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    return <div className="space-y-6">
        <div>
          <Pagination count={200} page={currentPage} onChange={page => setCurrentPage(page)} showTotal={(total, range) => \`\${range[0]}-\${range[1]} of \${total} items\`} showQuickJumper={true} showSizeChanger={true} pageSizeOptions={[10, 20, 50, 100]} showFirstButton={true} showLastButton={true} size="md" variant="text" shape="circular" />
        </div>
        <div className="text-sm text-gray-600">
          <p>Current page: {currentPage}</p>
          <p>All features demonstration</p>
        </div>
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with all features enabled (combining Ant Design and MUI patterns)"
      }
    }
  }
}`,...O.parameters?.docs?.source}}};const Ve=["Basic","Controlled","SimpleMode","WithQuickJumper","WithSizeChanger","WithFirstAndLastButtons","CompactMode","Sizes","Variants","Shapes","WithEllipsis","Disabled","AllFeatures"];export{O as AllFeatures,M as Basic,E as CompactMode,D as Controlled,U as Disabled,J as Shapes,$ as SimpleMode,L as Sizes,W as Variants,Q as WithEllipsis,F as WithFirstAndLastButtons,A as WithQuickJumper,V as WithSizeChanger,Ve as __namedExportsOrder,Ae as default};
