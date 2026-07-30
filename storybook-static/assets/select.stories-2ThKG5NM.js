import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as J,r as q}from"./iframe-BlJgP5YJ.js";import{c as Q}from"./index-DutoEiXV.js";import"./preload-helper-PPVm8Dsz.js";const X="_wrapper_1t6fr_1",Y="_label_1t6fr_7",ee="_required_1t6fr_11",ae="_helper_1t6fr_16",le="_errorText_1t6fr_21",te="_selectContainer_1t6fr_26",ne="_noChevron_1t6fr_45",re="_leftIcon_1t6fr_52",se="_rightIcon_1t6fr_53",oe="_clickable_1t6fr_64",ie="_select_1t6fr_26",ce="_error_1t6fr_21",de="_hasLeftIcon_1t6fr_101",ue="_hasRightIcon_1t6fr_104",pe="_placeholder_1t6fr_108",me="_outlined_1t6fr_113",be="_filled_1t6fr_127",fe="_flushed_1t6fr_141",he="_sm_1t6fr_156",ve="_md_1t6fr_181",ge="_lg_1t6fr_201",e={wrapper:X,label:Y,required:ee,helper:ae,errorText:le,selectContainer:te,noChevron:ne,leftIcon:re,rightIcon:se,clickable:oe,select:ie,error:ce,hasLeftIcon:de,hasRightIcon:ue,placeholder:pe,outlined:me,filled:be,flushed:fe,sm:he,md:ve,lg:ge},_e=Q(e.selectContainer,{variants:{variant:{outlined:e.outlined,filled:e.filled,flushed:e.flushed}},defaultVariants:{variant:"outlined"}});function xe(r){return"options"in r}const n=J.forwardRef(({label:r,helperText:C,error:s,size:w="md",variant:E="outlined",leftIcon:o,onLeftIconClick:T,clearable:N,placeholder:O,options:j,className:W,style:z,containerClassName:k,containerStyle:L,disabled:S,value:I,defaultValue:G,onChange:y,...V},U)=>{const[D,F]=q.useState(G??""),i=I!==void 0,R=i?I:D,A=q.useCallback(l=>{i||F(l.target.value),y?.(l)},[i,y]),M=l=>{l.stopPropagation(),i||F(""),y?.({target:{value:""}})},P=e[w]||e.md,K=`${e.wrapper} ${P} ${S?e.disabled:""}`,H=`${e.select} ${s?e.error:""} ${o?e.hasLeftIcon:""} ${e.hasRightIcon} ${W||""}`,$=N&&R&&!S,Z=()=>j?j.map((l,B)=>xe(l)?a.jsx("optgroup",{label:l.label,children:l.options.map(c=>a.jsx("option",{value:c.value,disabled:c.disabled,children:c.label},c.value))},l.label):a.jsx("option",{value:l.value,disabled:l.disabled,children:l.label},l.value)):null;return a.jsxs("div",{className:`${K} ${k||""}`,style:L,children:[r&&a.jsx("label",{className:e.label,children:r}),a.jsxs("div",{className:`${_e({variant:E})} ${$?e.noChevron:""}`,style:z,children:[o&&(T?a.jsx("button",{type:"button",className:`${e.leftIcon} ${e.clickable}`,onClick:T,tabIndex:-1,children:o}):a.jsx("span",{className:e.leftIcon,children:o})),a.jsxs("select",{ref:U,className:H,value:R,onChange:A,disabled:S,...V,children:[O&&a.jsx("option",{value:"",disabled:!0,hidden:!0,children:O}),Z()]}),$&&a.jsx("button",{type:"button",className:`${e.rightIcon} ${e.clickable}`,onClick:M,tabIndex:-1,children:"✕"})]}),s&&a.jsx("span",{className:e.errorText,children:s}),C&&!s&&a.jsx("span",{className:e.helper,children:C})]})});n.displayName="Select";n.__docgenInfo={description:"",methods:[],displayName:"Select",props:{label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"outlined" | "filled" | "flushed"',elements:[{name:"literal",value:'"outlined"'},{name:"literal",value:'"filled"'},{name:"literal",value:'"flushed"'}]},description:"",defaultValue:{value:'"outlined"',computed:!1}},leftIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},onLeftIconClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},clearable:{required:!1,tsType:{name:"boolean"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},options:{required:!1,tsType:{name:"union",raw:"SelectOption[] | SelectOptionGroup[]",elements:[{name:"Array",elements:[{name:"SelectOption"}],raw:"SelectOption[]"},{name:"Array",elements:[{name:"SelectOptionGroup"}],raw:"SelectOptionGroup[]"}]},description:""},containerClassName:{required:!1,tsType:{name:"string"},description:""},containerStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""}},composes:["Omit"]};const Oe={title:"Components/Select",component:n,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},variant:{control:"select",options:["outlined","filled","flushed"]},placeholder:{control:"text"},label:{control:"text"},helperText:{control:"text"},error:{control:"text"},disabled:{control:"boolean"},clearable:{control:"boolean"}},args:{placeholder:"Select an option"}},t=[{value:"apple",label:"Apple"},{value:"banana",label:"Banana"},{value:"orange",label:"Orange"},{value:"grape",label:"Grape"}],d={args:{options:t}},u={args:{label:"Favorite Fruit",options:t}},p={args:{label:"Country",options:[{value:"us",label:"United States"},{value:"ca",label:"Canada"},{value:"uk",label:"United Kingdom"}],helperText:"Select your country of residence."}},m={args:{label:"Category",options:t,error:"Please select a category."}},b={args:{label:"Role",value:"user",options:[{value:"admin",label:"Admin"},{value:"user",label:"User"},{value:"guest",label:"Guest"}],disabled:!0}},f={args:{label:"Country",leftIcon:"🌍",options:[{value:"us",label:"United States"},{value:"ca",label:"Canada"},{value:"uk",label:"United Kingdom"}]}},h={args:{label:"Favorite Fruit",options:t,clearable:!0,defaultValue:"banana"}},v={args:{label:"Favorite Fruit",placeholder:"Choose a fruit...",options:t}},g={args:{label:"Time Zone",placeholder:"Select timezone",options:[{label:"Americas",options:[{value:"est",label:"Eastern Time"},{value:"cst",label:"Central Time"},{value:"pst",label:"Pacific Time"}]},{label:"Europe",options:[{value:"gmt",label:"GMT"},{value:"cet",label:"Central European"},{value:"eet",label:"Eastern European"}]}]}},_={render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,maxWidth:400},children:[a.jsx(n,{label:"Outlined",variant:"outlined",options:t,placeholder:"Outlined"}),a.jsx(n,{label:"Filled",variant:"filled",options:t,placeholder:"Filled"}),a.jsx(n,{label:"Flushed",variant:"flushed",options:t,placeholder:"Flushed"})]})},x={render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,maxWidth:400},children:[a.jsx(n,{label:"Small",size:"sm",options:t,placeholder:"Small"}),a.jsx(n,{label:"Medium",size:"md",options:t,placeholder:"Medium"}),a.jsx(n,{label:"Large",size:"lg",options:t,placeholder:"Large"})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    options: fruitOptions
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Favorite Fruit",
    options: fruitOptions
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Country",
    options: [{
      value: "us",
      label: "United States"
    }, {
      value: "ca",
      label: "Canada"
    }, {
      value: "uk",
      label: "United Kingdom"
    }],
    helperText: "Select your country of residence."
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Category",
    options: fruitOptions,
    error: "Please select a category."
  }
}`,...m.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Role",
    value: "user",
    options: [{
      value: "admin",
      label: "Admin"
    }, {
      value: "user",
      label: "User"
    }, {
      value: "guest",
      label: "Guest"
    }],
    disabled: true
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Country",
    leftIcon: "🌍",
    options: [{
      value: "us",
      label: "United States"
    }, {
      value: "ca",
      label: "Canada"
    }, {
      value: "uk",
      label: "United Kingdom"
    }]
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Favorite Fruit",
    options: fruitOptions,
    clearable: true,
    defaultValue: "banana"
  }
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Favorite Fruit",
    placeholder: "Choose a fruit...",
    options: fruitOptions
  }
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Time Zone",
    placeholder: "Select timezone",
    options: [{
      label: "Americas",
      options: [{
        value: "est",
        label: "Eastern Time"
      }, {
        value: "cst",
        label: "Central Time"
      }, {
        value: "pst",
        label: "Pacific Time"
      }]
    }, {
      label: "Europe",
      options: [{
        value: "gmt",
        label: "GMT"
      }, {
        value: "cet",
        label: "Central European"
      }, {
        value: "eet",
        label: "Eastern European"
      }]
    }]
  }
}`,...g.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 400
  }}>
      <Select label="Outlined" variant="outlined" options={fruitOptions} placeholder="Outlined" />
      <Select label="Filled" variant="filled" options={fruitOptions} placeholder="Filled" />
      <Select label="Flushed" variant="flushed" options={fruitOptions} placeholder="Flushed" />
    </div>
}`,..._.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 400
  }}>
      <Select label="Small" size="sm" options={fruitOptions} placeholder="Small" />
      <Select label="Medium" size="md" options={fruitOptions} placeholder="Medium" />
      <Select label="Large" size="lg" options={fruitOptions} placeholder="Large" />
    </div>
}`,...x.parameters?.docs?.source}}};const je=["Default","WithLabel","WithHelperText","WithError","Disabled","WithLeftIcon","Clearable","WithPlaceholder","GroupedOptions","Variants","Sizes"];export{h as Clearable,d as Default,b as Disabled,g as GroupedOptions,x as Sizes,_ as Variants,m as WithError,p as WithHelperText,u as WithLabel,f as WithLeftIcon,v as WithPlaceholder,je as __namedExportsOrder,Oe as default};
