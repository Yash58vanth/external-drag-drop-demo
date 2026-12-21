import{j as t}from"./index-BAb0lU6B.js";import{S as Pe,M as He,Y as Be}from"./agenda-view-BdV-UzGD.js";import"./recurrence-editor-DVvUo9OH.js";import"./index-D5jfS-9e.js";/* empty css               */import"./index-lf5wH9A6.js";const Qe={id:"id",subject:"subject",location:"location",description:"description",startTime:"startTime",endTime:"endTime",isAllDay:"isAllDay",isBlock:"isBlock",isReadonly:"isReadonly"},Ve=[{id:1,subject:"Team stand-up",startTime:new Date(2026,9,14,9,0),endTime:new Date(2026,9,14,9,30),ownerId:1},{id:2,subject:"Design review",startTime:new Date(2026,9,14,11,0),endTime:new Date(2026,9,14,12,0),ownerId:2},{id:3,subject:"Release planning",startTime:new Date(2026,9,14,14,0),endTime:new Date(2026,9,14,15,30),ownerId:1},{id:4,subject:"Company offsite",startTime:new Date(2026,9,20),endTime:new Date(2026,9,23),isAllDay:!0,ownerId:2},{id:5,subject:"Quarterly review",startTime:new Date(2026,0,12,10,0),endTime:new Date(2026,0,12,11,0),ownerId:1},{id:6,subject:"Product launch",startTime:new Date(2026,5,3,9,0),endTime:new Date(2026,5,3,17,0),ownerId:2},{id:7,subject:"Maintenance window",startTime:new Date(2026,9,26,10,0),endTime:new Date(2026,9,26,12,0),isBlock:!0}],ze=[{name:"Owners",title:"Owner",field:"ownerId",idField:"id",textField:"text",dataSource:[{id:1,text:"Alice"},{id:2,text:"Bob"}]}],Le=e=>{const{selectedDate:w,showWeekNumber:Ye,showWeekend:je,workDays:Re,readOnly:Fe,minDate:y,maxDate:g,height:Ne,withEvents:Ee,withResources:D,onMoreEventsClick:Ae,...Ie}=e;return t.jsx("div",{className:"control-section",children:t.jsx("div",{className:"scheduler-control",children:t.jsxs(Pe,{height:Ne??"700px",width:"100%",defaultView:"Year",defaultSelectedDate:w??new Date(2026,9,14),showWeekNumber:Ye,showWeekend:je,workDays:Re,readOnly:Fe,minDate:y===void 0?void 0:new Date(y),maxDate:g===void 0?void 0:new Date(g),eventSettings:{dataSource:Ee===!1?[]:Ve,fields:Qe},resources:D?ze:void 0,group:D?{resources:["Owners"]}:void 0,onMoreEventsClick:Ae,children:[t.jsx(He,{}),t.jsx(Be,{...Ie})]})})})},Xe={title:"Scheduler/Year",component:Le,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{monthsCount:{control:{type:"number",min:1,max:36}},firstMonthOfYear:{control:{type:"number",min:0,max:11}},interval:{control:{type:"number",min:1,max:3}},firstDayOfWeek:{control:{type:"number",min:0,max:6}},showWeekNumber:{control:"boolean"},showWeekend:{control:"boolean"},readOnly:{control:"boolean"}}},r={name:"Default (calendar year)",args:{monthsCount:12,firstMonthOfYear:0,firstDayOfWeek:0}},a={name:"Date without events",args:{withEvents:!1}},s={name:"Fiscal year (firstMonthOfYear 3)",args:{firstMonthOfYear:3,selectedDate:new Date(2027,0,14)}},n={name:"monthsCount 3",args:{monthsCount:3}},o={name:"monthsCount 16",args:{monthsCount:16}},i={name:"interval 2 (24 months)",args:{interval:2}},c={name:"Monday start with week numbers",args:{firstDayOfWeek:1,showWeekNumber:!0}},d={name:"Work week (showWeekend false)",args:{showWeekend:!1,workDays:[1,2,3,4,5],firstDayOfWeek:1,showWeekNumber:!0}},m={name:"minDate and maxDate",args:{minDate:new Date(2026,5,1),maxDate:new Date(2026,10,15)}},l={name:"readOnly",args:{readOnly:!0}},p={name:"Resources (one aggregate marker per date)",args:{withResources:!0}},u={name:"Cell template",args:{cell:({date:e,type:w})=>e.getDate()===1?t.jsx("span",{style:{fontSize:9},title:w,children:"1st"}):null}},h={name:"Month header template",args:{monthHeader:({date:e})=>t.jsxs("span",{style:{color:e.getMonth()%3===0?"#c2185b":void 0},children:[e.toLocaleString("en-US",{month:"short"})," ",e.getFullYear()]})}};var f,k,v,b,x;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Default (calendar year)',
  args: {
    monthsCount: 12,
    firstMonthOfYear: 0,
    firstDayOfWeek: 0
  }
}`,...(v=(k=r.parameters)==null?void 0:k.docs)==null?void 0:v.source},description:{story:"2026: 12 month grids. 14 and 20-22 October have events; click one to see them. 26 October has only a block event, so no marker.",...(x=(b=r.parameters)==null?void 0:b.docs)==null?void 0:x.description}}};var W,S,M,T,O;a.parameters={...a.parameters,docs:{...(W=a.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Date without events',
  args: {
    withEvents: false
  }
}`,...(M=(S=a.parameters)==null?void 0:S.docs)==null?void 0:M.source},description:{story:'Click a date without events: the popup shows "There are no events scheduled on this day." and onMoreEventsClick receives data [].',...(O=(T=a.parameters)==null?void 0:T.docs)==null?void 0:O.description}}};var C,Y,j,R,F;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Fiscal year (firstMonthOfYear 3)',
  args: {
    firstMonthOfYear: 3,
    selectedDate: new Date(2027, 0, 14)
  }
}`,...(j=(Y=s.parameters)==null?void 0:Y.docs)==null?void 0:j.source},description:{story:"April to March; 14 Jan 2027 shows April 2026 to March 2027. Previous and next move by 12 months.",...(F=(R=s.parameters)==null?void 0:R.docs)==null?void 0:F.description}}};var N,E,A,I,P;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'monthsCount 3',
  args: {
    monthsCount: 3
  }
}`,...(A=(E=n.parameters)==null?void 0:E.docs)==null?void 0:A.source},description:{story:"Any count other than 12 starts at the selected month. Previous and next move by 3 months.",...(P=(I=n.parameters)==null?void 0:I.docs)==null?void 0:P.description}}};var H,B,Q,V,z;o.parameters={...o.parameters,docs:{...(H=o.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'monthsCount 16',
  args: {
    monthsCount: 16
  }
}`,...(Q=(B=o.parameters)==null?void 0:B.docs)==null?void 0:Q.source},description:{story:"Sixteen months from October 2026: there is no upper limit.",...(z=(V=o.parameters)==null?void 0:V.docs)==null?void 0:z.description}}};var L,U,_,J,q;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'interval 2 (24 months)',
  args: {
    interval: 2
  }
}`,...(_=(U=i.parameters)==null?void 0:U.docs)==null?void 0:_.source},description:{story:"Two years: 24 grids.",...(q=(J=i.parameters)==null?void 0:J.docs)==null?void 0:q.description}}};var G,K,X,Z,$;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Monday start with week numbers',
  args: {
    firstDayOfWeek: 1,
    showWeekNumber: true
  }
}`,...(X=(K=c.parameters)==null?void 0:K.docs)==null?void 0:X.source},description:{story:"Monday start and a week-number column.",...($=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:$.description}}};var ee,te,re,ae,se;d.parameters={...d.parameters,docs:{...(ee=d.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Work week (showWeekend false)',
  args: {
    showWeekend: false,
    workDays: [1, 2, 3, 4, 5],
    firstDayOfWeek: 1,
    showWeekNumber: true
  }
}`,...(re=(te=d.parameters)==null?void 0:te.docs)==null?void 0:re.source},description:{story:"showWeekend false with workDays Monday to Friday: each month grid has five columns. Work-day cells have the work-day background.",...(se=(ae=d.parameters)==null?void 0:ae.docs)==null?void 0:se.description}}};var ne,oe,ie,ce,de;m.parameters={...m.parameters,docs:{...(ne=m.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'minDate and maxDate',
  args: {
    minDate: new Date(2026, 5, 1),
    maxDate: new Date(2026, 10, 15)
  }
}`,...(ie=(oe=m.parameters)==null?void 0:oe.docs)==null?void 0:ie.source},description:{story:"Dates outside minDate and maxDate are dimmed and inert, and show no marker.",...(de=(ce=m.parameters)==null?void 0:ce.docs)==null?void 0:de.description}}};var me,le,pe,ue,he;l.parameters={...l.parameters,docs:{...(me=l.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: 'readOnly',
  args: {
    readOnly: true
  }
}`,...(pe=(le=l.parameters)==null?void 0:le.docs)==null?void 0:pe.source},description:{story:"The popup and event details stay viewable; creating from a cell (double-click) is blocked.",...(he=(ue=l.parameters)==null?void 0:ue.docs)==null?void 0:he.description}}};var we,ye,ge,De,fe;p.parameters={...p.parameters,docs:{...(we=p.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Resources (one aggregate marker per date)',
  args: {
    withResources: true
  }
}`,...(ge=(ye=p.parameters)==null?void 0:ye.docs)==null?void 0:ge.source},description:{story:"Resource grouping does not change the layout: one marker per date, counting every resource.",...(fe=(De=p.parameters)==null?void 0:De.docs)==null?void 0:fe.description}}};var ke,ve,be,xe,We;u.parameters={...u.parameters,docs:{...(ke=u.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  name: 'Cell template',
  args: {
    cell: ({
      date,
      type
    }: SchedulerCellProps) => date.getDate() === 1 ? <span style={{
      fontSize: 9
    }} title={type}>1st</span> : null
  }
}`,...(be=(ve=u.parameters)==null?void 0:ve.docs)==null?void 0:be.source},description:{story:'The cell template receives type "yearCell".',...(We=(xe=u.parameters)==null?void 0:xe.docs)==null?void 0:We.description}}};var Se,Me,Te,Oe,Ce;h.parameters={...h.parameters,docs:{...(Se=h.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  name: 'Month header template',
  args: {
    monthHeader: ({
      date
    }: SchedulerMonthHeaderProps) => <span style={{
      color: date.getMonth() % 3 === 0 ? '#c2185b' : undefined
    }}>\r
                {date.toLocaleString('en-US', {
        month: 'short'
      })} {date.getFullYear()}\r
            </span>
  }
}`,...(Te=(Me=h.parameters)==null?void 0:Me.docs)==null?void 0:Te.source},description:{story:"The month title template receives the first day of the month and the first day of the next month (exclusive). The grid keeps its standard accessible name.",...(Ce=(Oe=h.parameters)==null?void 0:Oe.docs)==null?void 0:Ce.description}}};const Ze=["DefaultYear","DateWithoutEvents","FiscalYear","Quarter","SixteenMonths","TwoYears","MondayStartWithWeekNumbers","WorkWeek","MinMaxDate","ReadOnly","WithResources","CellTemplate","MonthHeaderTemplate"];export{u as CellTemplate,a as DateWithoutEvents,r as DefaultYear,s as FiscalYear,m as MinMaxDate,c as MondayStartWithWeekNumbers,h as MonthHeaderTemplate,n as Quarter,l as ReadOnly,o as SixteenMonths,i as TwoYears,p as WithResources,d as WorkWeek,Ze as __namedExportsOrder,Xe as default};
