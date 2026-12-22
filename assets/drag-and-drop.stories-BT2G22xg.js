import{j as e}from"./index-BAb0lU6B.js";import{r as l}from"./index-D5jfS-9e.js";import{S as u,D as v,W as x,a as b,M as y,T as O,b as V}from"./agenda-view-QpYRiEsd.js";import"./recurrence-editor-Da63lPP1.js";import{d as D,r as L}from"./dataSource-CfBITlIu.js";/* empty css               */import"./index-lf5wH9A6.js";const N=({logger:n})=>{const[t,r]=l.useState([]);return l.useEffect(()=>{const o=a=>{const m=a.detail,g=new Date().toLocaleTimeString();r(p=>[`${g} - ${m}`,...p].slice(0,50))};return n.addEventListener("log",o),()=>n.removeEventListener("log",o)},[n]),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[e.jsx("h4",{style:{margin:0},children:"Event trace"}),e.jsx("button",{onClick:()=>r([]),children:"Clear"})]}),e.jsx("div",{id:"event-trace",style:{height:510,overflow:"auto",border:"1px solid #e0e0e0",borderRadius:4,padding:8,background:"#fafafa"},children:t.length===0?e.jsx("div",{style:{color:"#666"},children:"Interact with the scheduler to see events here."}):e.jsx("ul",{style:{listStyle:"none",padding:0,margin:0},children:t.map((o,a)=>e.jsx("li",{style:{padding:"4px 0",borderBottom:"1px dashed #e5e5e5"},children:o},a))})})]})},W=({enable:n=!0})=>{const t={dataSource:D,fields:{id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"}},r=l.useRef(null);return e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(u,{ref:r,height:"550px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",eventDrag:n,eventSettings:t,children:[e.jsx(v,{}),e.jsx(x,{}),e.jsx(b,{}),e.jsx(y,{})]})})})},A=({timeMovable:n=!0,resourceMovable:t=!0})=>{const r=[{name:"Owners",dataSource:[{OwnerText:"Nancy",Id:1,OwnerColor:"#ffaa00"},{OwnerText:"Steven",Id:2,OwnerColor:"#f8a398"},{OwnerText:"Michael",Id:3,OwnerColor:"#7499e1"}],field:"OwnerId",title:"Owner",textField:"OwnerText",idField:"Id",colorField:"OwnerColor"}];return e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(u,{height:"550px",width:"100%",defaultSelectedDate:new Date(2018,3,1),defaultView:"TimelineDay",eventDrag:{timeMovable:n,resourceMovable:t},eventSettings:{dataSource:L},resources:r,group:{resources:["Owners"]},children:[e.jsx(O,{}),e.jsx(V,{})]})})})},z=({})=>{const n=l.useRef(new EventTarget),t=l.useMemo(()=>o=>{n.current.dispatchEvent(new CustomEvent("log",{detail:o}))},[]),r={dataSource:D,fields:{id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"}};return e.jsx("div",{className:"control-section",children:e.jsxs("div",{className:"scheduler-control",style:{display:"grid",gridTemplateColumns:"1fr 320px",gap:"16px"},children:[e.jsxs(u,{height:"550px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",eventDrag:!0,eventSettings:r,onDragStart:()=>t("onDragStart"),onDrag:()=>t("onDrag"),onDragStop:()=>t("onDragStop"),children:[e.jsx(v,{}),e.jsx(x,{}),e.jsx(b,{}),e.jsx(y,{})]}),e.jsx(N,{logger:n.current})]})})},F=({enable:n=!0,interval:t=10,excludeSelectors:r="sf-all-day-cell",autoScroll:o=!0,scrollBy:a=5,timeDelay:m=10,navigationEnable:g=!1,navigationTimeDelay:p=2e3})=>{const C={dataSource:D,fields:{id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"}};return e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(u,{height:"550px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",eventDrag:{enable:n,interval:t,excludeSelectors:r,scroll:{enable:o,scrollBy:a,timeDelay:m},navigation:{enable:g,timeDelay:p}},eventSettings:C,children:[e.jsx(v,{}),e.jsx(x,{}),e.jsx(b,{}),e.jsx(y,{})]})})})},J={title:"Scheduler/Drag and Drop",parameters:{layout:"padded",docs:{description:{component:"Meta configuration for the Storybook stories"}}},tags:["autodocs"]},s={render:n=>e.jsx(W,{...n}),args:{enable:!0},parameters:{controls:{include:["enable"]}},argTypes:{enable:{control:"boolean"}}},i={render:n=>e.jsx(F,{...n}),args:{enable:!0,interval:15,excludeSelectors:"sf-all-day-cell",autoScroll:!0,scrollBy:5,timeDelay:10,navigationEnable:!1,navigationTimeDelay:2e3},parameters:{controls:{include:["enable","interval","excludeSelectors","autoScroll","scrollBy","timeDelay","navigationEnable","navigationTimeDelay"]}},argTypes:{enable:{control:"boolean"},interval:{control:"number"},excludeSelectors:{control:"text"},autoScroll:{control:"boolean"},scrollBy:{control:"number"},timeDelay:{control:"number"},navigationEnable:{control:"boolean"},navigationTimeDelay:{control:"select",options:[1e3,2e3,3e3,4e3,5e3]}}},c={render:()=>e.jsx(z,{})},d={render:n=>e.jsx(A,{...n}),args:{timeMovable:!0,resourceMovable:!0},parameters:{controls:{include:["timeMovable","resourceMovable"]}},argTypes:{timeMovable:{control:"boolean"},resourceMovable:{control:"boolean"}}};var S,h,j;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <EventDragSample {...args} />,
  args: {
    enable: true
  },
  parameters: {
    controls: {
      include: ['enable']
    }
  },
  argTypes: {
    enable: {
      control: 'boolean'
    }
  }
}`,...(j=(h=s.parameters)==null?void 0:h.docs)==null?void 0:j.source}}};var f,w,T;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <CustomizedSample {...args} />,
  args: {
    enable: true,
    interval: 15,
    excludeSelectors: 'sf-all-day-cell',
    autoScroll: true,
    scrollBy: 5,
    timeDelay: 10,
    navigationEnable: false,
    navigationTimeDelay: 2000
  },
  parameters: {
    controls: {
      include: ['enable', 'interval', 'excludeSelectors', 'autoScroll', 'scrollBy', 'timeDelay', 'navigationEnable', 'navigationTimeDelay']
    }
  },
  argTypes: {
    enable: {
      control: 'boolean'
    },
    interval: {
      control: 'number'
    },
    excludeSelectors: {
      control: 'text'
    },
    autoScroll: {
      control: 'boolean'
    },
    scrollBy: {
      control: 'number'
    },
    timeDelay: {
      control: 'number'
    },
    navigationEnable: {
      control: 'boolean'
    },
    navigationTimeDelay: {
      control: 'select',
      options: [1000, 2000, 3000, 4000, 5000]
    }
  }
}`,...(T=(w=i.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var E,M,I;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <DragEventsSample />
}`,...(I=(M=c.parameters)==null?void 0:M.docs)==null?void 0:I.source}}};var k,R,B;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => <MovementRestrictionSample {...args} />,
  args: {
    timeMovable: true,
    resourceMovable: true
  },
  parameters: {
    controls: {
      include: ['timeMovable', 'resourceMovable']
    }
  },
  argTypes: {
    timeMovable: {
      control: 'boolean'
    },
    resourceMovable: {
      control: 'boolean'
    }
  }
}`,...(B=(R=d.parameters)==null?void 0:R.docs)==null?void 0:B.source}}};const K=["EventDrag","Customization","UserEndEvents","MovementRestriction"];export{i as Customization,s as EventDrag,d as MovementRestriction,c as UserEndEvents,K as __namedExportsOrder,J as default};
