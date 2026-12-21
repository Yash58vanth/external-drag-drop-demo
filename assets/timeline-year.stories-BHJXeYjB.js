import{j as a}from"./index-BAb0lU6B.js";import{r as yr}from"./index-D5jfS-9e.js";import{S as vr,D as fr,M as Dr,h as Tr}from"./agenda-view-BdV-UzGD.js";import"./recurrence-editor-DVvUo9OH.js";/* empty css               */import"./index-lf5wH9A6.js";const Or={id:"id",subject:"subject",location:"location",description:"description",startTime:"startTime",endTime:"endTime",isAllDay:"isAllDay",isBlock:"isBlock",isReadonly:"isReadonly"},xr=(s,t)=>{const o=[],i=[];for(let r=1;r<=s;r++){o.push({RoomText:`Room ${r}`,Id:r,RoomColor:r%2?"#ffaa00":"#f8a398"});for(let n=0;n<2;n++)i.push({OwnerText:`Owner ${r}.${n+1}`,Id:(r-1)*2+n+1,OwnerGroupId:r,OwnerColor:n?"#74992e":"#7499e1"})}const k=[];for(let r=0;r<t;r++){const n=r*7%(s*2)+1,b=new Date(2026,r*5%12,1+r*11%27,9),C=new Date(b.getTime()+(1+r%4)*24*60*60*1e3+480*60*1e3);k.push({id:1e3+r,subject:`Event ${r+1}`,RoomId:Math.ceil(n/2),OwnerId:n,startTime:b,endTime:C})}return{resources:[{name:"Rooms",dataSource:o,field:"RoomId",title:"Room",textField:"RoomText",idField:"Id",colorField:"RoomColor"},{name:"Owners",dataSource:i,field:"OwnerId",title:"Owner",textField:"OwnerText",idField:"Id",groupIDField:"OwnerGroupId",colorField:"OwnerColor"}],events:k}},Rr=s=>{const{selectedDate:t,firstDayOfWeek:o,showWeekend:i,workDays:k,minDate:j,maxDate:r,height:n,events:b,rowAutoHeight:C,readOnly:pr,resources:wr,group:hr,resourceCount:E,eventCount:M,...gr}=s,I=yr.useMemo(()=>E?xr(E,M??0):null,[E,M]),W=I?I.events:b;return a.jsx("div",{className:"control-section",children:a.jsx("div",{className:"scheduler-control",children:a.jsxs(vr,{height:n??"600px",width:"100%",defaultView:"TimelineYear",defaultSelectedDate:t??new Date(2026,9,14),firstDayOfWeek:o,showWeekend:i,workDays:k,minDate:j===void 0?void 0:new Date(j),maxDate:r===void 0?void 0:new Date(r),rowAutoHeight:C,readOnly:pr,resources:I?I.resources:wr,group:hr,eventSettings:W?{dataSource:W,fields:Or}:void 0,children:[a.jsx(fr,{}),a.jsx(Dr,{}),a.jsx(Tr,{...gr})]})})})},Er={title:"Scheduler/Timeline Year",component:Rr,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{monthsCount:{control:{type:"number",min:1,max:24}},firstMonthOfYear:{control:{type:"number",min:0,max:11}},interval:{control:{type:"number",min:1,max:3}},firstDayOfWeek:{control:{type:"number",min:0,max:6}},showWeekend:{control:"boolean"}}},d={name:"Default (calendar year)",args:{monthsCount:12,firstMonthOfYear:0,firstDayOfWeek:0,showWeekend:!0}},c={name:"Monday start",args:{firstDayOfWeek:1}},m={name:"showWeekend: false (26 columns)",args:{firstDayOfWeek:0,showWeekend:!1,workDays:[1,2,3,4,5]}},l={name:"Fiscal year (firstMonthOfYear 3)",args:{firstMonthOfYear:3,selectedDate:new Date(2027,1,14)}},u={name:"monthsCount 3",args:{monthsCount:3}},p={name:"interval 2 (24 months)",args:{interval:2}},w={name:"minDate and maxDate",args:{minDate:new Date(2026,2,10),maxDate:new Date(2026,8,20)}},h={name:"Leap year 2028",args:{selectedDate:new Date(2028,5,1)}},g={name:"Templates",args:{monthHeader:({date:s})=>a.jsxs("strong",{children:[s.toLocaleString("en",{month:"short"})," ",s.getFullYear()]}),weekDay:({day:s,dayIndex:t})=>a.jsxs("span",{children:[s.charAt(0),t===0||t===6?"*":""]}),cellHeader:({date:s})=>a.jsx("span",{children:s.getDate()}),cell:({date:s,type:t})=>s.getDate()===1?a.jsx("div",{style:{fontSize:10},title:t,children:"1st"}):null}},e=(s,t,o=0,i=0)=>new Date(2026,s,t,o,i),S=[{id:1,subject:"Planning",startTime:e(0,5,9),endTime:e(0,5,10)},{id:2,subject:"Conference",startTime:e(0,28,9),endTime:e(1,3,17)},{id:3,subject:"Release freeze",startTime:e(2,16),endTime:e(2,21),isAllDay:!0},{id:4,subject:"Offsite",startTime:e(5,29,9),endTime:e(6,2,17)},{id:5,subject:"Holiday",startTime:e(11,24),endTime:e(11,26),isAllDay:!0},{id:6,subject:"Year end close",startTime:e(11,30,9),endTime:new Date(2027,0,3,17)},{id:7,subject:"Standup",startTime:e(9,14,8,30),endTime:e(9,14,9)},{id:8,subject:"Design review",startTime:e(9,14,10),endTime:e(9,14,11)},{id:9,subject:"Customer call",startTime:e(9,14,13),endTime:e(9,14,14)},{id:10,subject:"1:1",startTime:e(9,14,15),endTime:e(9,14,15,30)},{id:11,subject:"Retro",startTime:e(9,14,16),endTime:e(9,14,17)},{id:12,subject:"Office closed",startTime:e(7,14),endTime:e(7,15),isAllDay:!0,isBlock:!0},{id:13,subject:"Maintenance",startTime:e(4,12,12),endTime:e(4,12,13),isBlock:!0}],y={name:"Events (segments, lanes, +N more)",args:{events:S,selectedDate:new Date(2026,9,14)}},v={name:"maxEventsStack 4",args:{events:S,maxEventsStack:4}},f={name:"rowAutoHeight",args:{events:S,rowAutoHeight:!0}},D={name:"Events, showWeekend false",args:{events:S,showWeekend:!1,workDays:[1,2,3,4,5]}},T={name:"readOnly",args:{events:S,readOnly:!0}},lr=[{name:"Rooms",dataSource:[{RoomText:"Room 1",Id:1,RoomColor:"#ffaa00"},{RoomText:"Room 2",Id:2,RoomColor:"#f8a398"}],field:"RoomId",title:"Room",textField:"RoomText",idField:"Id",colorField:"RoomColor"},{name:"Owners",dataSource:[{OwnerText:"Nancy",Id:1,OwnerGroupId:1,OwnerColor:"#7499e1"},{OwnerText:"Steven",Id:2,OwnerGroupId:2,OwnerColor:"#74992e"}],field:"OwnerId",title:"Owner",textField:"OwnerText",idField:"Id",groupIDField:"OwnerGroupId",colorField:"OwnerColor"}],ur=[{id:1,subject:"Audit",RoomId:1,OwnerId:1,startTime:e(0,28,9),endTime:e(1,3,17)},{id:2,subject:"Fit-out",RoomId:1,OwnerId:1,startTime:new Date(2025,11,1,9),endTime:e(2,15,17)},{id:3,subject:"Room 2 training",RoomId:2,OwnerId:2,startTime:e(5,1,9),endTime:e(5,2,17)},{id:4,subject:"Standup",RoomId:1,OwnerId:1,startTime:e(9,14,8,30),endTime:e(9,14,9)},{id:5,subject:"Design review",RoomId:1,OwnerId:1,startTime:e(9,14,10),endTime:e(9,14,11)},{id:6,subject:"Customer call",RoomId:1,OwnerId:1,startTime:e(9,14,13),endTime:e(9,14,14)},{id:7,subject:"1:1",RoomId:1,OwnerId:1,startTime:e(9,14,15),endTime:e(9,14,15,30)},{id:8,subject:"Retro",RoomId:1,OwnerId:1,startTime:e(9,14,16),endTime:e(9,14,17)},{id:9,subject:"Maintenance",RoomId:2,OwnerId:2,startTime:e(4,12,12),endTime:e(4,12,13),isBlock:!0}],O={name:"Grouped (resources as rows)",args:{events:ur,resources:lr,group:{resources:["Rooms","Owners"]}}},x={name:"Grouped, virtual scrolling",args:{group:{resources:["Rooms","Owners"]},allowVirtualScrolling:!0,overscanCount:2,resourceCount:30,eventCount:300},argTypes:{resourceCount:{name:"Rooms (2 owners each)",control:{type:"number",min:1,max:500,step:1}},eventCount:{name:"Events",control:{type:"number",min:0,max:5e3,step:10}}}},R={name:"Grouped, fiscal year",args:{events:ur,resources:lr,group:{resources:["Rooms","Owners"]},firstMonthOfYear:3}};var F,Y,A,G,H;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Default (calendar year)',
  args: {
    monthsCount: 12,
    firstMonthOfYear: 0,
    firstDayOfWeek: 0,
    showWeekend: true
  }
}`,...(A=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:A.source},description:{story:"2026, Sunday start: 12 month rows, 37 columns. Reading down a column shows one weekday in every month.",...(H=(G=d.parameters)==null?void 0:G.docs)==null?void 0:H.description}}};var V,N,P,L,z;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Monday start',
  args: {
    firstDayOfWeek: 1
  }
}`,...(P=(N=c.parameters)==null?void 0:N.docs)==null?void 0:P.source},description:{story:"Monday start: March 2026 starts on a Sunday, so it has 6 leading fillers.",...(z=(L=c.parameters)==null?void 0:L.docs)==null?void 0:z.description}}};var B,$,Q,_,q;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'showWeekend: false (26 columns)',
  args: {
    firstDayOfWeek: 0,
    showWeekend: false,
    workDays: [1, 2, 3, 4, 5]
  }
}`,...(Q=($=m.parameters)==null?void 0:$.docs)==null?void 0:Q.source},description:{story:"Mon-Fri only: 37 columns become 26; each remaining column is still one weekday.",...(q=(_=m.parameters)==null?void 0:_.docs)==null?void 0:q.description}}};var J,K,U,X,Z;l.parameters={...l.parameters,docs:{...(J=l.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Fiscal year (firstMonthOfYear 3)',
  args: {
    firstMonthOfYear: 3,
    selectedDate: new Date(2027, 1, 14)
  }
}`,...(U=(K=l.parameters)==null?void 0:K.docs)==null?void 0:U.source},description:{story:"April to March; 14 Feb 2027 shows April 2026 to March 2027. Navigation moves by 12 months.",...(Z=(X=l.parameters)==null?void 0:X.docs)==null?void 0:Z.description}}};var ee,re,se,te,ne;u.parameters={...u.parameters,docs:{...(ee=u.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'monthsCount 3',
  args: {
    monthsCount: 3
  }
}`,...(se=(re=u.parameters)==null?void 0:re.docs)==null?void 0:se.source},description:{story:"Any count other than 12 starts at the selected month. Previous and next move by 3 months.",...(ne=(te=u.parameters)==null?void 0:te.docs)==null?void 0:ne.description}}};var ae,oe,ie,de,ce;p.parameters={...p.parameters,docs:{...(ae=p.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'interval 2 (24 months)',
  args: {
    interval: 2
  }
}`,...(ie=(oe=p.parameters)==null?void 0:oe.docs)==null?void 0:ie.source},description:{story:"Two years, interval 2: 24 rows.",...(ce=(de=p.parameters)==null?void 0:de.docs)==null?void 0:ce.description}}};var me,le,ue,pe,we;w.parameters={...w.parameters,docs:{...(me=w.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: 'minDate and maxDate',
  args: {
    minDate: new Date(2026, 2, 10),
    maxDate: new Date(2026, 8, 20)
  }
}`,...(ue=(le=w.parameters)==null?void 0:le.docs)==null?void 0:ue.source},description:{story:"Days before minDate and after maxDate are dimmed and hatched, with aria-disabled.",...(we=(pe=w.parameters)==null?void 0:pe.docs)==null?void 0:we.description}}};var he,ge,ye,ve,fe;h.parameters={...h.parameters,docs:{...(he=h.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Leap year 2028',
  args: {
    selectedDate: new Date(2028, 5, 1)
  }
}`,...(ye=(ge=h.parameters)==null?void 0:ge.docs)==null?void 0:ye.source},description:{story:"February 2028 has 29 days.",...(fe=(ve=h.parameters)==null?void 0:ve.docs)==null?void 0:fe.description}}};var De,Te,Oe,xe,Re;g.parameters={...g.parameters,docs:{...(De=g.parameters)==null?void 0:De.docs,source:{originalSource:`{
  name: 'Templates',
  args: {
    monthHeader: ({
      date
    }: SchedulerMonthHeaderProps) => <strong>{date.toLocaleString('en', {
        month: 'short'
      })} {date.getFullYear()}</strong>,
    weekDay: ({
      day,
      dayIndex
    }: SchedulerWeekDayProps) => <span>{day.charAt(0)}{dayIndex === 0 || dayIndex === 6 ? '*' : ''}</span>,
    cellHeader: ({
      date
    }: SchedulerCellHeaderProps) => <span>{date.getDate()}</span>,
    cell: ({
      date,
      type
    }: SchedulerCellProps) => date.getDate() === 1 ? <div style={{
      fontSize: 10
    }} title={type}>1st</div> : null
  }
}`,...(Oe=(Te=g.parameters)==null?void 0:Te.docs)==null?void 0:Oe.source},description:{story:"monthHeader, weekDay, cellHeader and cell templates. Fillers never call cellHeader or cell.",...(Re=(xe=g.parameters)==null?void 0:xe.docs)==null?void 0:Re.description}}};var Se,ke,be,Ie,je;y.parameters={...y.parameters,docs:{...(Se=y.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  name: 'Events (segments, lanes, +N more)',
  args: {
    events: yearEvents,
    selectedDate: new Date(2026, 9, 14)
  }
}`,...(be=(ke=y.parameters)==null?void 0:ke.docs)==null?void 0:be.source},description:{story:"Events as one chip per month row. A chip that crosses a month end continues in the next row with an arrow. 14 Oct has five events.",...(je=(Ie=y.parameters)==null?void 0:Ie.docs)==null?void 0:je.description}}};var Ce,Ee,Me,We,Fe;v.parameters={...v.parameters,docs:{...(Ce=v.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  name: 'maxEventsStack 4',
  args: {
    events: yearEvents,
    maxEventsStack: 4
  }
}`,...(Me=(Ee=v.parameters)==null?void 0:Ee.docs)==null?void 0:Me.source},description:{story:'maxEventsStack 4: 14 Oct shows four chips and "+1 more".',...(Fe=(We=v.parameters)==null?void 0:We.docs)==null?void 0:Fe.description}}};var Ye,Ae,Ge,He,Ve;f.parameters={...f.parameters,docs:{...(Ye=f.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  name: 'rowAutoHeight',
  args: {
    events: yearEvents,
    rowAutoHeight: true
  }
}`,...(Ge=(Ae=f.parameters)==null?void 0:Ae.docs)==null?void 0:Ge.source},description:{story:'rowAutoHeight: the October row grows to fit all five events; there is no "+N more".',...(Ve=(He=f.parameters)==null?void 0:He.docs)==null?void 0:Ve.description}}};var Ne,Pe,Le,ze,Be;D.parameters={...D.parameters,docs:{...(Ne=D.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  name: 'Events, showWeekend false',
  args: {
    events: yearEvents,
    showWeekend: false,
    workDays: [1, 2, 3, 4, 5]
  }
}`,...(Le=(Pe=D.parameters)==null?void 0:Pe.docs)==null?void 0:Le.source},description:{story:"Weekend columns removed: chips cover only visible days.",...(Be=(ze=D.parameters)==null?void 0:ze.docs)==null?void 0:Be.description}}};var $e,Qe,_e,qe,Je;T.parameters={...T.parameters,docs:{...($e=T.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  name: 'readOnly',
  args: {
    events: yearEvents,
    readOnly: true
  }
}`,...(_e=(Qe=T.parameters)==null?void 0:Qe.docs)==null?void 0:_e.source},description:{story:"readOnly: clicking a cell only selects it; no quick popup.",...(Je=(qe=T.parameters)==null?void 0:qe.docs)==null?void 0:Je.description}}};var Ke,Ue,Xe,Ze,er;O.parameters={...O.parameters,docs:{...(Ke=O.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: 'Grouped (resources as rows)',
  args: {
    events: groupedEvents,
    resources: groupedRooms,
    group: {
      resources: ['Rooms', 'Owners']
    }
  }
}`,...(Xe=(Ue=O.parameters)==null?void 0:Ue.docs)==null?void 0:Xe.source},description:{story:"Grouped: rooms > owners as rows, 12 month columns. A month cell click proposes an all-day event over the month.",...(er=(Ze=O.parameters)==null?void 0:Ze.docs)==null?void 0:er.description}}};var rr,sr,tr,nr,ar;x.parameters={...x.parameters,docs:{...(rr=x.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  name: 'Grouped, virtual scrolling',
  args: {
    group: {
      resources: ['Rooms', 'Owners']
    },
    allowVirtualScrolling: true,
    overscanCount: 2,
    resourceCount: 30,
    eventCount: 300
  },
  argTypes: {
    resourceCount: {
      name: 'Rooms (2 owners each)',
      control: {
        type: 'number',
        min: 1,
        max: 500,
        step: 1
      }
    },
    eventCount: {
      name: 'Events',
      control: {
        type: 'number',
        min: 0,
        max: 5000,
        step: 10
      }
    }
  }
}`,...(tr=(sr=x.parameters)==null?void 0:sr.docs)==null?void 0:tr.source},description:{story:"Grouped with virtualization: rows stay within the viewport; lazy windows carry the year range. Rooms and events are generated; change both in Controls.",...(ar=(nr=x.parameters)==null?void 0:nr.docs)==null?void 0:ar.description}}};var or,ir,dr,cr,mr;R.parameters={...R.parameters,docs:{...(or=R.parameters)==null?void 0:or.docs,source:{originalSource:`{
  name: 'Grouped, fiscal year',
  args: {
    events: groupedEvents,
    resources: groupedRooms,
    group: {
      resources: ['Rooms', 'Owners']
    },
    firstMonthOfYear: 3
  }
}`,...(dr=(ir=R.parameters)==null?void 0:ir.docs)==null?void 0:dr.source},description:{story:"Fiscal year grouped: the window spans April 2026 to March 2027.",...(mr=(cr=R.parameters)==null?void 0:cr.docs)==null?void 0:mr.description}}};const Mr=["DefaultYear","MondayStart","HideWeekend","FiscalYear","Quarter","TwoYears","MinMaxDate","LeapYear","Templates","WithEvents","MaxEventsStack","RowAutoHeight","EventsWithoutWeekend","ReadOnly","Grouped","GroupedVirtual","GroupedFiscal"];export{d as DefaultYear,D as EventsWithoutWeekend,l as FiscalYear,O as Grouped,R as GroupedFiscal,x as GroupedVirtual,m as HideWeekend,h as LeapYear,v as MaxEventsStack,w as MinMaxDate,c as MondayStart,u as Quarter,T as ReadOnly,f as RowAutoHeight,g as Templates,p as TwoYears,y as WithEvents,Mr as __namedExportsOrder,Er as default};
