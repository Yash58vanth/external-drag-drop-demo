import{j as r}from"./index-BAb0lU6B.js";import{S as h,D as i,W as D,a as x,M as g,T as E,b as m,d as p,c as v,h as b}from"./agenda-view-QpYRiEsd.js";import"./recurrence-editor-Da63lPP1.js";import"./index-D5jfS-9e.js";/* empty css               */import"./index-lf5wH9A6.js";const l=e=>[{Id:`${e}1`,Subject:`${e} Planning`,StartTime:new Date(2017,9,30,10),EndTime:new Date(2017,9,30,11)},{Id:`${e}2`,Subject:`${e} Review`,StartTime:new Date(2017,9,31,13),EndTime:new Date(2017,9,31,15)},{Id:`${e}3`,Subject:`${e} Demo`,StartTime:new Date(2017,10,1,9),EndTime:new Date(2017,10,1,10)}],w=[{dataSource:l("A")},{dataSource:l("B")}],j=[r.jsx(i,{},"day"),r.jsx(D,{},"week"),r.jsx(x,{},"workweek"),r.jsx(g,{},"month"),r.jsx(E,{},"tday"),r.jsx(m,{},"tweek"),r.jsx(p,{},"tworkweek"),r.jsx(v,{},"tmonth"),r.jsx(b,{},"tyear")],S=e=>{const t=e.eventDragArea?{eventDragArea:e.eventDragArea}:{},d=[{enable:e.scheduler1Enable,externalDrag:e.scheduler1ExternalDrag,externalDrop:e.scheduler1ExternalDrop,interval:e.scheduler1Interval,...t},{enable:e.scheduler2Enable,externalDrag:e.scheduler2ExternalDrag,externalDrop:e.scheduler2ExternalDrop,interval:e.scheduler2Interval,...t}];return r.jsxs("div",{className:"control-section",style:{display:"grid",gap:16},children:[r.jsx("div",{className:"drag-area",style:{display:"grid",gap:16},children:d.map((u,n)=>r.jsxs("div",{style:{minWidth:0},children:[r.jsxs("h4",{style:{margin:"0 0 8px"},children:["Scheduler ",n+1]}),r.jsx(h,{height:"360px",defaultSelectedDate:new Date(2017,9,30),defaultView:n?"Month":"Week",eventSettings:w[n],eventDrag:u,children:j})]},n))}),r.jsxs("p",{style:{margin:0,color:"#555"},children:["Change the eventDrag options of each Scheduler in the controls panel. Set eventDragArea to a CSS selector such as"," ",r.jsx("code",{children:".drag-area"})," to keep drags inside that element; leave it empty to drag across the document."]})]})},W={title:"Scheduler/External drag and drop/Customization",parameters:{layout:"padded"},tags:["autodocs"]},a={render:e=>r.jsx(S,{...e}),args:{scheduler1Enable:!0,scheduler1ExternalDrag:!0,scheduler1ExternalDrop:!0,scheduler1Interval:15,scheduler2Enable:!0,scheduler2ExternalDrag:!0,scheduler2ExternalDrop:!0,scheduler2Interval:15,eventDragArea:""},parameters:{controls:{include:["scheduler1Enable","scheduler1ExternalDrag","scheduler1ExternalDrop","scheduler1Interval","scheduler2Enable","scheduler2ExternalDrag","scheduler2ExternalDrop","scheduler2Interval","eventDragArea"]}},argTypes:{scheduler1Enable:{control:"boolean"},scheduler1ExternalDrag:{control:"boolean"},scheduler1ExternalDrop:{control:"boolean"},scheduler1Interval:{control:"number"},scheduler2Enable:{control:"boolean"},scheduler2ExternalDrag:{control:"boolean"},scheduler2ExternalDrop:{control:"boolean"},scheduler2Interval:{control:"number"},eventDragArea:{control:"text"}}};var s,o,c;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: (args: DragOptions) => <Demo {...args} />,
  args: {
    scheduler1Enable: true,
    scheduler1ExternalDrag: true,
    scheduler1ExternalDrop: true,
    scheduler1Interval: 15,
    scheduler2Enable: true,
    scheduler2ExternalDrag: true,
    scheduler2ExternalDrop: true,
    scheduler2Interval: 15,
    eventDragArea: ''
  },
  parameters: {
    controls: {
      include: ['scheduler1Enable', 'scheduler1ExternalDrag', 'scheduler1ExternalDrop', 'scheduler1Interval', 'scheduler2Enable', 'scheduler2ExternalDrag', 'scheduler2ExternalDrop', 'scheduler2Interval', 'eventDragArea']
    }
  },
  argTypes: {
    scheduler1Enable: {
      control: 'boolean'
    },
    scheduler1ExternalDrag: {
      control: 'boolean'
    },
    scheduler1ExternalDrop: {
      control: 'boolean'
    },
    scheduler1Interval: {
      control: 'number'
    },
    scheduler2Enable: {
      control: 'boolean'
    },
    scheduler2ExternalDrag: {
      control: 'boolean'
    },
    scheduler2ExternalDrop: {
      control: 'boolean'
    },
    scheduler2Interval: {
      control: 'number'
    },
    eventDragArea: {
      control: 'text'
    }
  }
}`,...(c=(o=a.parameters)==null?void 0:o.docs)==null?void 0:c.source}}};const f=["CustomizeEventDrag"];export{a as CustomizeEventDrag,f as __namedExportsOrder,W as default};
