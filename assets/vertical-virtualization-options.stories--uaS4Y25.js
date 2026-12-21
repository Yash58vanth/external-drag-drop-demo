import{j as d}from"./index-BAb0lU6B.js";import{S as W,D as A,W as E,a as R,M as _}from"./agenda-view-BdV-UzGD.js";import"./recurrence-editor-DVvUo9OH.js";import"./index-D5jfS-9e.js";const $={title:"Scheduler/Vertical/Virtualization Options",parameters:{layout:"padded"},tags:["autodocs"]},F=e=>Array.from({length:e},(s,l)=>({Id:l+1,Text:`Owner ${l+1}`})),b=["Project planning","Customer review","Design workshop","Release readiness","Team check-in","Support coverage"],S=[7,8,9,10,11,13,14,15,16,17,18,19],Y=e=>e==="Day"?[new Date(2025,0,20)]:e==="Week"?Array.from({length:7},(s,l)=>new Date(2025,0,19+l)):e==="WorkWeek"?Array.from({length:5},(s,l)=>new Date(2025,0,20+l)):Array.from({length:31},(s,l)=>new Date(2025,0,l+1)),H=(e,s,l)=>{const a=Y(s),u=s==="Month"?2:24,z=a.length*u,m=Math.max(1,Math.floor(l)),v=m>=z,I=e.flatMap(t=>{const r=a.map(()=>new Set);return Array.from({length:m},(D,n)=>{const c=n<z,f=n-z,o=c?v?Math.floor(n/u):n%a.length:f%a.length,i=c?v?n%u:Math.floor(n/a.length):Math.floor(f/a.length),M=a[o];let y,h;if(c&&v)y=s==="Month"?S[(t.Id+o+i)%S.length]:i%24,h=s==="Month"?(t.Id*11+o*17+i*23)%60:[0,30,15,45][(t.Id+o+i)%4],r[o].add(y*60+h);else if(c){const g=Math.floor((m-1-o)/a.length)+1,C=Math.floor((i+.5)*24*60/g);y=Math.floor(C/60),h=C%60,r[o].add(C)}else{let g=(t.Id*31+o*53+i*137)%1440;for(;r[o].has(g);)g=(g+1)%1440;r[o].add(g),y=Math.floor(g/60),h=g%60}const x=Math.min([60,30,30,15][(t.Id+o+i)%4],60-h),w=new Date(M.getFullYear(),M.getMonth(),M.getDate(),y,h);return{Id:(t.Id-1)*m+n+1,Subject:`${b[(t.Id+o+i)%b.length]} - ${t.Text}`,StartTime:w,EndTime:new Date(w.getTime()+x*60*1e3),IsAllDay:!1,OwnerId:t.Id}})}),O=e.flatMap(t=>a.flatMap((r,D)=>t.Id===1&&r.getDate()===20||(t.Id+D)%17===0?[{Id:e.length*m+(t.Id-1)*a.length+D+1,Subject:`All-day coverage - ${t.Text}`,StartTime:new Date(r.getFullYear(),r.getMonth(),r.getDate()),EndTime:new Date(r.getFullYear(),r.getMonth(),r.getDate(),23,59),IsAllDay:!0,OwnerId:t.Id}]:[])),P=new Set(a.map(t=>t.getTime())),j=e.length*m+e.length*a.length+1,k=e.flatMap((t,r)=>Array.from({length:35},(D,n)=>{const c=new Date(2024,11,29+n);if(P.has(c.getTime())||(t.Id+n)%3!==0)return[];const f=S[(t.Id+n)%S.length],o=(t.Id*11+n*17)%60,i=new Date(c.getFullYear(),c.getMonth(),c.getDate(),f,o);return[{Id:j+r*35+n,Subject:`${b[(t.Id+n)%b.length]} - ${t.Text}`,StartTime:i,EndTime:new Date(i.getTime()+[60,30,45][(t.Id+n)%3]*60*1e3),IsAllDay:!1,OwnerId:t.Id}]}).flat());return[...I,...O,...k]},B=e=>{const s=F(e.resourceCount),l=[{name:"Owners",field:"OwnerId",title:"Owner",textField:"Text",idField:"Id",dataSource:s}],a=H(s,e.view,e.eventsPerResource),u={allowVirtualScrolling:e.allowVirtualScrolling,overscanCount:e.overscanCount,enableLazyLoading:e.enableLazyLoading,lazyLoadingPageSize:e.lazyLoadingPageSize};return d.jsx("div",{className:"control-section",children:d.jsx("div",{className:"scheduler-control",children:d.jsxs(W,{height:"600px",width:"100%",defaultView:e.view,defaultSelectedDate:new Date(2025,0,20),eventSettings:{dataSource:a},resources:l,group:{resources:["Owners"],byDate:e.byDate},children:[d.jsx(A,{...u}),d.jsx(E,{...u}),d.jsx(R,{...u}),d.jsx(_,{...u})]},`${e.view}-${e.byDate}-${e.resourceCount}-${e.eventsPerResource}`)})})},p={render:e=>d.jsx(B,{...e}),args:{view:"Week",byDate:!1,allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!1,lazyLoadingPageSize:20,resourceCount:100,eventsPerResource:168},parameters:{controls:{include:["view","byDate","allowVirtualScrolling","overscanCount","enableLazyLoading","lazyLoadingPageSize","resourceCount","eventsPerResource"]}},argTypes:{view:{control:"select",options:["Day","Week","WorkWeek","Month"]},byDate:{control:"boolean"},allowVirtualScrolling:{control:"boolean"},overscanCount:{control:{type:"number",min:0,max:12,step:1}},enableLazyLoading:{control:"boolean"},lazyLoadingPageSize:{control:{type:"number",min:10,max:100,step:10}},resourceCount:{control:"select",options:[100,200,500,1e3]},eventsPerResource:{control:{type:"number",min:50,max:336,step:1}}}};var L,V,T;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args: VirtualizationOptions) => <CustomizableVirtualizationDemo {...args} />,
  args: {
    view: 'Week',
    byDate: false,
    allowVirtualScrolling: true,
    overscanCount: 3,
    enableLazyLoading: false,
    lazyLoadingPageSize: 20,
    resourceCount: 100,
    eventsPerResource: 168
  },
  parameters: {
    controls: {
      include: ['view', 'byDate', 'allowVirtualScrolling', 'overscanCount', 'enableLazyLoading', 'lazyLoadingPageSize', 'resourceCount', 'eventsPerResource']
    }
  },
  argTypes: {
    view: {
      control: 'select',
      options: ['Day', 'Week', 'WorkWeek', 'Month']
    },
    byDate: {
      control: 'boolean'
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
    enableLazyLoading: {
      control: 'boolean'
    },
    lazyLoadingPageSize: {
      control: {
        type: 'number',
        min: 10,
        max: 100,
        step: 10
      }
    },
    resourceCount: {
      control: 'select',
      options: [100, 200, 500, 1000]
    },
    eventsPerResource: {
      control: {
        type: 'number',
        min: 50,
        max: 336,
        step: 1
      }
    }
  }
}`,...(T=(V=p.parameters)==null?void 0:V.docs)==null?void 0:T.source}}};const N=["CustomizableVirtualizationOptions"],Q=Object.freeze(Object.defineProperty({__proto__:null,CustomizableVirtualizationOptions:p,__namedExportsOrder:N,default:$},Symbol.toStringTag,{value:"Module"}));export{p as C,Q as V};
