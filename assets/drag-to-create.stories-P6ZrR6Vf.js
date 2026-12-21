import{j as e}from"./index-BAb0lU6B.js";import{r as g}from"./index-D5jfS-9e.js";import{S as s,D as x,W as c,a as B,M as h,T as P,b as j,d as N,c as H,h as M}from"./agenda-view-BdV-UzGD.js";import"./recurrence-editor-DVvUo9OH.js";import{d as Q,r as G}from"./dataSource-CfBITlIu.js";/* empty css               */import"./index-lf5wH9A6.js";const F=({logger:n})=>{const[r,l]=g.useState([]);return g.useEffect(()=>{const a=t=>{const o=t.detail,W=new Date().toLocaleTimeString();l($=>[`${W} - ${o}`,...$].slice(0,50))};return n.addEventListener("log",a),()=>n.removeEventListener("log",a)},[n]),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[e.jsx("h4",{style:{margin:0},children:"Event trace"}),e.jsx("button",{onClick:()=>l([]),children:"Clear"})]}),e.jsx("div",{id:"event-trace",style:{height:510,overflow:"auto",border:"1px solid #e0e0e0",borderRadius:4,padding:8,background:"#fafafa"},children:r.length===0?e.jsx("div",{style:{color:"#666"},children:"Press on a cell and drag to see the drag-to-create events here."}):e.jsx("ul",{style:{listStyle:"none",padding:0,margin:0},children:r.map((a,t)=>e.jsx("li",{style:{padding:"4px 0",borderBottom:"1px dashed #e5e5e5"},children:a},t))})})]})},S={dataSource:Q,fields:{id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"}},_=[{name:"Owners",dataSource:[{OwnerText:"Nancy",Id:1,OwnerColor:"#ffaa00"},{OwnerText:"Steven",Id:2,OwnerColor:"#f8a398"},{OwnerText:"Michael",Id:3,OwnerColor:"#7499e1"}],field:"OwnerId",title:"Owner",textField:"OwnerText",idField:"Id",colorField:"OwnerColor"}],b=n=>`${n.startTime.toLocaleString()} to ${n.endTime.toLocaleString()}${n.isAllDay?" (all day)":""}${n.groupIndex===void 0?"":`, group ${n.groupIndex}`}`,Y=({enable:n})=>e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(s,{height:"550px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",dragToCreate:n,eventSettings:S,children:[e.jsx(x,{}),e.jsx(c,{}),e.jsx(B,{}),e.jsx(h,{}),e.jsx(P,{}),e.jsx(j,{}),e.jsx(N,{}),e.jsx(H,{}),e.jsx(M,{})]})})}),q=({enable:n})=>e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(s,{height:"550px",width:"100%",defaultSelectedDate:new Date(2018,3,1),defaultView:"Week",dragToCreate:n,eventSettings:{dataSource:G},resources:_,group:{resources:["Owners"]},children:[e.jsx(x,{}),e.jsx(c,{}),e.jsx(h,{}),e.jsx(P,{}),e.jsx(j,{})]})})}),z=({inlineEditing:n,showQuickInfoPopup:r})=>e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(s,{height:"550px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",inlineEditing:n,showQuickInfoPopup:r,eventSettings:S,children:[e.jsx(c,{}),e.jsx(h,{})]})})}),J=({interval:n,autoScroll:r,scrollBy:l,timeDelay:a})=>e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"scheduler-control",children:e.jsxs(s,{height:"400px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",dragToCreate:{interval:n,scroll:{enable:r,scrollBy:l,timeDelay:a}},eventSettings:S,children:[e.jsx(x,{}),e.jsx(c,{}),e.jsx(j,{})]})})}),K=({cancelOnStart:n,cancelOnStop:r,snapToHours:l})=>{const a=g.useRef(new EventTarget),t=g.useMemo(()=>o=>{a.current.dispatchEvent(new CustomEvent("log",{detail:o}))},[]);return e.jsx("div",{className:"control-section",children:e.jsxs("div",{className:"scheduler-control",style:{display:"grid",gridTemplateColumns:"1fr 320px",gap:"16px"},children:[e.jsxs(s,{height:"550px",width:"100%",defaultSelectedDate:new Date(2017,10,1),defaultView:"Week",eventSettings:S,onDragCreateStart:o=>{o.cancel=n,t(`onDragCreateStart ${b(o)}${n?" - cancelled":""}`)},onDragCreating:o=>{l&&!o.isAllDay&&(o.endTime=new Date(Math.ceil(o.endTime.getTime()/36e5)*36e5)),t(`onDragCreating ${b(o)}`)},onDragCreateStop:o=>{o.cancel=r,t(`onDragCreateStop ${b(o)}${r?" - cancelled":""}`)},children:[e.jsx(x,{}),e.jsx(c,{}),e.jsx(h,{})]}),e.jsx(F,{logger:a.current})]})})},ae={title:"Scheduler/Drag To Create",parameters:{layout:"padded",docs:{description:{component:"Meta configuration for the Storybook stories"}}},tags:["autodocs"]},i={render:n=>e.jsx(Y,{...n}),args:{enable:!0},parameters:{controls:{include:["enable"]}},argTypes:{enable:{control:"boolean"}}},d={render:n=>e.jsx(q,{...n}),args:{enable:!0},parameters:{controls:{include:["enable"]}},argTypes:{enable:{control:"boolean"}}},u={render:n=>e.jsx(z,{...n}),args:{inlineEditing:!0,showQuickInfoPopup:!0},parameters:{controls:{include:["inlineEditing","showQuickInfoPopup"]}},argTypes:{inlineEditing:{control:"boolean"},showQuickInfoPopup:{control:"boolean"}}},p={render:n=>e.jsx(J,{...n}),args:{interval:15,autoScroll:!0,scrollBy:10,timeDelay:100},parameters:{controls:{include:["interval","autoScroll","scrollBy","timeDelay"]}},argTypes:{interval:{control:"number"},autoScroll:{control:"boolean"},scrollBy:{control:"number"},timeDelay:{control:"number"}}},m={render:n=>e.jsx(K,{...n}),args:{cancelOnStart:!1,cancelOnStop:!1,snapToHours:!1},parameters:{controls:{include:["cancelOnStart","cancelOnStop","snapToHours"]}},argTypes:{cancelOnStart:{control:"boolean"},cancelOnStop:{control:"boolean"},snapToHours:{control:"boolean"}}};var w,f,y;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: (args: {
    enable: boolean;
  }) => <AllViewsSample {...args} />,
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
}`,...(y=(f=i.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var T,v,D;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: (args: {
    enable: boolean;
  }) => <ResourceGroupingSample {...args} />,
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
}`,...(D=(v=d.parameters)==null?void 0:v.docs)==null?void 0:D.source}}};var I,O,k;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: (args: {
    inlineEditing: boolean;
    showQuickInfoPopup: boolean;
  }) => <PopupRoutingSample {...args} />,
  args: {
    inlineEditing: true,
    showQuickInfoPopup: true
  },
  parameters: {
    controls: {
      include: ['inlineEditing', 'showQuickInfoPopup']
    }
  },
  argTypes: {
    inlineEditing: {
      control: 'boolean'
    },
    showQuickInfoPopup: {
      control: 'boolean'
    }
  }
}`,...(k=(O=u.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};var E,C,A;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (args: {
    interval: number;
    autoScroll: boolean;
    scrollBy: number;
    timeDelay: number;
  }) => <IntervalAndScrollSample {...args} />,
  args: {
    interval: 15,
    autoScroll: true,
    scrollBy: 10,
    timeDelay: 100
  },
  parameters: {
    controls: {
      include: ['interval', 'autoScroll', 'scrollBy', 'timeDelay']
    }
  },
  argTypes: {
    interval: {
      control: 'number'
    },
    autoScroll: {
      control: 'boolean'
    },
    scrollBy: {
      control: 'number'
    },
    timeDelay: {
      control: 'number'
    }
  }
}`,...(A=(C=p.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var V,R,L;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: (args: {
    cancelOnStart: boolean;
    cancelOnStop: boolean;
    snapToHours: boolean;
  }) => <LifecycleSample {...args} />,
  args: {
    cancelOnStart: false,
    cancelOnStop: false,
    snapToHours: false
  },
  parameters: {
    controls: {
      include: ['cancelOnStart', 'cancelOnStop', 'snapToHours']
    }
  },
  argTypes: {
    cancelOnStart: {
      control: 'boolean'
    },
    cancelOnStop: {
      control: 'boolean'
    },
    snapToHours: {
      control: 'boolean'
    }
  }
}`,...(L=(R=m.parameters)==null?void 0:R.docs)==null?void 0:L.source}}};const te=["AllSupportedViews","ResourceGrouping","PopupRoutingAndInlineEditing","IntervalAndAutoScroll","LifecycleEventsAndCancellation"];export{i as AllSupportedViews,p as IntervalAndAutoScroll,m as LifecycleEventsAndCancellation,u as PopupRoutingAndInlineEditing,d as ResourceGrouping,te as __namedExportsOrder,ae as default};
