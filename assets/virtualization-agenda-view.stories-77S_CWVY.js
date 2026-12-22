import{j as a}from"./index-BAb0lU6B.js";import{c as C}from"./index-BmYVXWzj.js";import{r as h}from"./index-D5jfS-9e.js";import{S,A as L}from"./agenda-view-Dl3bsS_9.js";import{D as A,O as x}from"./recurrence-editor-Da63lPP1.js";import{A as f}from"./agenda-virtual-scrolling.stories-CJqIvN9z.js";import"./index-lf5wH9A6.js";import"./entry-preview-DZoRJw1b.js";import"./iframe-DJrjVCBM.js";import"./chunk-XP5HYGXS-BHXC9YeQ.js";import"./entry-preview-docs-DZrLKcDt.js";import"./index-DgH-xKnr.js";/* empty css               */const{RemoteHttpLazyLoading:z}=C(f),b={dataSource:new A({url:"https://services.syncfusion.com/react/production/api/VirtualEventData",adaptor:new x,crossDomain:!0}),fields:{id:"Id",subject:"Subject",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay"}},w=({resourceCount:e})=>{const n=h.useMemo(()=>Array.from({length:e},(r,t)=>({Id:t+1,Name:`Resource ${t+1}`,Color:["#1aaa55","#357cd2","#7fa900","#9b1a1a","#ff8e28","#a3368d"][t%6]})),[e]);return a.jsx("div",{className:"control-section",children:a.jsx("div",{className:"scheduler-control",children:a.jsx(S,{height:"550px",width:"100%",defaultSelectedDate:new Date(2023,3,1),minDate:new Date(2023,3,1),defaultView:"Agenda",eventSettings:b,resources:[{field:"ResourceId",title:"Resource",name:"Resources",idField:"Id",textField:"Name",colorField:"Color",dataSource:n}],group:{resources:["Resources"]},children:a.jsx(L,{agendaDaysCount:7,interval:1,enableLazyLoading:!0,hideEmptyAgendaDays:!0})})})})},j=Array.from({length:730},(e,n)=>{const r=new Date(2021,0,1+Math.floor(n/2),8+n%2*4);return{Id:n+1,Subject:`Appointment ${n+1}`,StartTime:r,EndTime:new Date(r.getTime()+3600*1e3),IsAllDay:!1}}),v=({agendaDaysCount:e,interval:n,allowVirtualScrolling:r,hideEmptyAgendaDays:t})=>a.jsx("div",{className:"control-section",children:a.jsx("div",{className:"scheduler-control",children:a.jsx(S,{height:"550px",width:"100%",defaultSelectedDate:new Date(2021,0,15),defaultView:"Agenda",eventSettings:{dataSource:j},children:a.jsx(L,{agendaDaysCount:e,interval:n,allowVirtualScrolling:r,hideEmptyAgendaDays:t})})})}),q={title:"Scheduler/Virtualization/Agenda View",parameters:{layout:"padded"}},o={name:"Customization",args:{agendaDaysCount:7,interval:1,allowVirtualScrolling:!0,hideEmptyAgendaDays:!0},argTypes:{agendaDaysCount:{control:{type:"number",min:1,max:31,step:1}},interval:{control:{type:"number",min:1,max:12,step:1}},allowVirtualScrolling:{control:"boolean"},hideEmptyAgendaDays:{control:"boolean"}},render:e=>a.jsx(v,{...e})},s={name:"Lazy Loading",args:{agendaDaysCount:7},argTypes:{agendaDaysCount:{control:{type:"number",min:1,max:31,step:1}}},render:({agendaDaysCount:e})=>a.jsx(z,{agendaDaysCount:e})},i={name:"Resource Lazy Loading",args:{resourceCount:70},argTypes:{resourceCount:{control:{type:"number",min:1,max:70,step:1}}},render:({resourceCount:e})=>a.jsx(w,{resourceCount:e})};var d,c,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Customization',
  args: {
    agendaDaysCount: 7,
    interval: 1,
    allowVirtualScrolling: true,
    hideEmptyAgendaDays: true
  },
  argTypes: {
    agendaDaysCount: {
      control: {
        type: 'number',
        min: 1,
        max: 31,
        step: 1
      }
    },
    interval: {
      control: {
        type: 'number',
        min: 1,
        max: 12,
        step: 1
      }
    },
    allowVirtualScrolling: {
      control: 'boolean'
    },
    hideEmptyAgendaDays: {
      control: 'boolean'
    }
  },
  render: args => <AgendaCustomizationSample {...args} />
}`,...(m=(c=o.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var l,u,p;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Lazy Loading',
  args: {
    agendaDaysCount: 7
  },
  argTypes: {
    agendaDaysCount: {
      control: {
        type: 'number',
        min: 1,
        max: 31,
        step: 1
      }
    }
  },
  render: ({
    agendaDaysCount
  }) => <AgendaLazyLoadingSample agendaDaysCount={agendaDaysCount} />
}`,...(p=(u=s.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var g,y,D;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Resource Lazy Loading',
  args: {
    resourceCount: 70
  },
  argTypes: {
    resourceCount: {
      control: {
        type: 'number',
        min: 1,
        max: 70,
        step: 1
      }
    }
  },
  render: ({
    resourceCount
  }) => <ResourceLazyLoadingSample resourceCount={resourceCount} />
}`,...(D=(y=i.parameters)==null?void 0:y.docs)==null?void 0:D.source}}};const B=["Customization","LazyLoading","ResourceLazyLoading"];export{o as Customization,s as LazyLoading,i as ResourceLazyLoading,B as __namedExportsOrder,q as default};
