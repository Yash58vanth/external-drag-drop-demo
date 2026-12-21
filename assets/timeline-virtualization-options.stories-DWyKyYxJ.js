import{j as g}from"./index-BAb0lU6B.js";import{S as C,T as E,b as L,d as M,c as F}from"./agenda-view-BdV-UzGD.js";import{D as A,W as k}from"./recurrence-editor-DVvUo9OH.js";import"./index-D5jfS-9e.js";const V={title:"Scheduler/Timeline/Virtualization Options",parameters:{layout:"padded"},tags:["autodocs"]},f=[0,2,4,5,8,10,12,15,18,20,22],b=["Daily standup","Sprint review","Release check","Design sync","QA validation","Support triage","Product backlog","Client briefing","Incident review","Planning board"],x=(e,t,n)=>{const l=Array.from({length:e},(o,s)=>s+1).filter(o=>{const s=o%7;return o<=2||o===4||o===6||o===8||o===10||o===13||o===15||o===16||o===19||o===20||o===22||o===23||o===25||o===26||o===27||o===28||o===29||o===30||o===31||s===0||s===2||s===4});return Array.from({length:n},(o,s)=>l[(s*2+t)%l.length]??(s+t)%e+1)},h=["Operations","Support","Engineering","Security","Finance","Marketing","Customer Success","Infrastructure","Analytics","Compliance","Product","QA","HR","Sales","Design","Legal","Data","Field Support","Training","Procurement"],z=e=>[{name:"Teams",field:"TeamId",title:"Team",textField:"TeamText",idField:"Id",colorField:"TeamColor",dataSource:Array.from({length:e},(t,n)=>({Id:n+1,TeamText:`${h[n%h.length]} ${Math.floor(n/h.length)+1}`,TeamColor:n%2===0?"#ffaa00":"#7499e1"}))}],$=(e,t)=>{const n=new Date(2025,0,1),l=new Date(2025,1,0).getDate(),o=e*t;return Array.from({length:o},(s,R)=>{const a=R%e+1,r=Math.floor(R/e)+1,c=x(l,a+r,t),i=c[(r-1)%c.length]??1,u=new Date(n.getFullYear(),n.getMonth(),i),d=f[(a+r+i)%f.length],m=(a*17+r*13+i)%60,v=1+(a+r+i)%3,S=Math.min(23,d+v);return{Id:R+1,Subject:`${b[(a+r)%b.length]} • ${h[(a+r)%h.length]}`,StartTime:new Date(u.getFullYear(),u.getMonth(),u.getDate(),d,m),EndTime:new Date(u.getFullYear(),u.getMonth(),u.getDate(),S,(m+30)%60),TeamId:a,IsAllDay:!1,Description:`Resource ${a} • event ${r} • ${u.toDateString()} • ${d}:00 slot`}})},O=e=>{const t=Math.max(4,Math.ceil(e/6)),n=Math.max(1,Math.ceil(e/t));return[{name:"Rooms",field:"RoomId",title:"Room",textField:"RoomText",idField:"Id",colorField:"RoomColor",dataSource:Array.from({length:n},(l,o)=>({Id:o+1,RoomText:`Room ${o+1}`,RoomColor:o%2===0?"#d328bc":"#531df7"}))},{name:"Owners",field:"OwnerId",title:"Owner",textField:"OwnerText",idField:"Id",groupIDField:"RoomGroupId",colorField:"OwnerColor",dataSource:Array.from({length:e},(l,o)=>({Id:o+1,OwnerText:`Owner ${o+1}`,RoomGroupId:Math.floor(o/t)+1,OwnerColor:o%2===0?"#ffaa00":"#7499e1"}))}]},j=(e,t)=>{const n=e*t,l=new Date(2025,0,1),o=new Date(2025,1,0).getDate(),s=Math.max(4,Math.ceil(e/6));return Array.from({length:n},(R,a)=>{const r=a%e+1,c=Math.floor(a/e)+1,i=Math.floor((r-1)/s)+1,u=x(o,r+c,t),d=u[(c-1)%u.length]??1,m=new Date(l.getFullYear(),l.getMonth(),d),v=f[(r+c+d)%f.length],S=(r*19+c*11+d)%60,I=1+(r+c+d)%2,y=Math.min(23,v+I);return{Id:a+1,Subject:`${b[(r+c)%b.length]} • ${i}`,StartTime:new Date(m.getFullYear(),m.getMonth(),m.getDate(),v,S),EndTime:new Date(m.getFullYear(),m.getMonth(),m.getDate(),y,(S+30)%60),RoomId:i,OwnerId:r,IsAllDay:!1,Description:`Room ${i} • owner ${r} • ${m.toDateString()} • event ${c}`}})},_=[{name:"Resources",field:"ResourceId",title:"Resource",textField:"ResourceText",idField:"Id",colorField:"ResourceColor",dataSource:Array.from({length:1e3},(e,t)=>({Id:t+1,ResourceText:`Resource ${t+1}`,ResourceColor:t%2===0?"#ffaa00":"#7499e1"}))}],H=[{name:"Rooms",field:"RoomId",title:"Room",textField:"RoomText",idField:"Id",colorField:"RoomColor",dataSource:Array.from({length:10},(e,t)=>({Id:t+1,RoomText:`Room ${t+1}`,RoomColor:t%2===0?"#d328bc":"#531df7"}))},{name:"Resources",field:"ResourceId",title:"Resource",textField:"ResourceText",idField:"Id",groupIDField:"RoomGroupId",colorField:"ResourceColor",dataSource:Array.from({length:1e3},(e,t)=>({Id:t+1,ResourceText:`Resource ${t+1}`,RoomGroupId:Math.floor(t/100)+1,ResourceColor:t%2===0?"#ffaa00":"#7499e1"}))}],P=new A({url:"https://services.syncfusion.com/react/production/api/VirtualEventData",adaptor:new k,crossDomain:!0}),W={dataSource:P,fields:{id:"Id",subject:"Subject",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly",location:"Location",description:"Description"}},N=e=>{Array.isArray(e.result)&&e.result.forEach(t=>{t.RoomId=Math.floor((Number(t.ResourceId)-1)/100)+1})},Y=e=>{const t=e.scenario==="Remote flat resources"||e.scenario==="Remote resource tree",n=e.scenario==="Remote resource tree",l=e.scenario==="Expandable resource groups",o=z(e.resourceRowCount),s=$(e.resourceRowCount,e.eventsPerRow),R=O(e.resourceRowCount),a=j(e.resourceRowCount,e.eventsPerRow),r=n?H:l?R:t?_:o,c=n?["Rooms","Resources"]:l?["Rooms","Owners"]:t?["Resources"]:["Teams"],i=t?W:{dataSource:l?a:s};return g.jsx("div",{className:"control-section",children:g.jsx("div",{className:"scheduler-control",children:g.jsxs(C,{height:"600px",width:"100%",defaultView:e.view,defaultSelectedDate:t?new Date(2023,3,1):new Date(2025,0,20),eventSettings:i,resources:r,group:{resources:c},rowAutoHeight:e.rowAutoHeight,onDataBind:n?N:void 0,children:[g.jsx(E,{allowVirtualScrolling:e.allowVirtualScrolling,overscanCount:e.overscanCount,maxEventsStack:e.maxEventsStack,enableLazyLoading:e.enableLazyLoading}),g.jsx(L,{allowVirtualScrolling:e.allowVirtualScrolling,overscanCount:e.overscanCount,maxEventsStack:e.maxEventsStack,enableLazyLoading:e.enableLazyLoading}),g.jsx(M,{allowVirtualScrolling:e.allowVirtualScrolling,overscanCount:e.overscanCount,maxEventsStack:e.maxEventsStack,enableLazyLoading:e.enableLazyLoading}),g.jsx(F,{allowVirtualScrolling:e.allowVirtualScrolling,overscanCount:e.overscanCount,maxEventsStack:e.maxEventsStack,enableLazyLoading:e.enableLazyLoading})]},`${e.scenario}-${e.view}-${e.resourceRowCount}-${e.eventsPerRow}`)})})},w={render:e=>g.jsx(Y,{...e}),args:{scenario:"Local flat resources",view:"TimelineMonth",allowVirtualScrolling:!0,overscanCount:3,maxEventsStack:1,enableLazyLoading:!1,rowAutoHeight:!1,resourceRowCount:80,eventsPerRow:4},parameters:{controls:{include:["scenario","view","allowVirtualScrolling","overscanCount","maxEventsStack","enableLazyLoading","rowAutoHeight","resourceRowCount","eventsPerRow"]}},argTypes:{scenario:{control:"select",options:["Local flat resources","Expandable resource groups","Remote flat resources","Remote resource tree"]},view:{control:"select",options:["TimelineDay","TimelineWeek","TimelineWorkWeek","TimelineMonth"]},allowVirtualScrolling:{control:"boolean"},overscanCount:{control:{type:"number",min:0,max:12,step:1}},maxEventsStack:{control:{type:"number",min:1,max:10,step:1}},enableLazyLoading:{control:"boolean"},rowAutoHeight:{control:"boolean"},resourceRowCount:{control:{type:"number",min:1,max:5e3,step:1}},eventsPerRow:{control:{type:"number",min:1,max:10,step:1}}}};var p,T,D;w.parameters={...w.parameters,docs:{...(p=w.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <CustomizableVirtualizationDemo {...args} />,
  args: {
    scenario: 'Local flat resources',
    view: 'TimelineMonth',
    allowVirtualScrolling: true,
    overscanCount: 3,
    maxEventsStack: 1,
    enableLazyLoading: false,
    rowAutoHeight: false,
    resourceRowCount: 80,
    eventsPerRow: 4
  },
  parameters: {
    controls: {
      include: ['scenario', 'view', 'allowVirtualScrolling', 'overscanCount', 'maxEventsStack', 'enableLazyLoading', 'rowAutoHeight', 'resourceRowCount', 'eventsPerRow']
    }
  },
  argTypes: {
    scenario: {
      control: 'select',
      options: ['Local flat resources', 'Expandable resource groups', 'Remote flat resources', 'Remote resource tree']
    },
    view: {
      control: 'select',
      options: ['TimelineDay', 'TimelineWeek', 'TimelineWorkWeek', 'TimelineMonth']
    },
    allowVirtualScrolling: {
      control: 'boolean'
    },
    overscanCount: {
      control: {
        type: 'number',
        min: 0,
        max: 12,
        step: 1
      }
    },
    maxEventsStack: {
      control: {
        type: 'number',
        min: 1,
        max: 10,
        step: 1
      }
    },
    enableLazyLoading: {
      control: 'boolean'
    },
    rowAutoHeight: {
      control: 'boolean'
    },
    resourceRowCount: {
      control: {
        type: 'number',
        min: 1,
        max: 5000,
        step: 1
      }
    },
    eventsPerRow: {
      control: {
        type: 'number',
        min: 1,
        max: 10,
        step: 1
      }
    }
  }
}`,...(D=(T=w.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};const G=["CustomizableVirtualizationOptions"],K=Object.freeze(Object.defineProperty({__proto__:null,CustomizableVirtualizationOptions:w,__namedExportsOrder:G,default:V},Symbol.toStringTag,{value:"Module"}));export{w as C,K as T};
