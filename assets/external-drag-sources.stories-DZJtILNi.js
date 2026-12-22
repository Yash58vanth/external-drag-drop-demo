import{j as e}from"./index-BAb0lU6B.js";import{r as h}from"./index-D5jfS-9e.js";import{S as D,D as ie,W as le,a as ce,M as ue,T as me,b as he,d as pe,c as ge,h as ve,s as De}from"./agenda-view-QpYRiEsd.js";import{D as I}from"./recurrence-editor-Da63lPP1.js";/* empty css               */import"./index-lf5wH9A6.js";const T=new Date(2017,9,30),c=(t,r)=>new Date(2017,9,30+t,r),Se=t=>[{Id:`${t}1`,Subject:`${t} Planning`,StartTime:c(0,10),EndTime:c(0,11)},{Id:`${t}2`,Subject:`${t} Review`,StartTime:c(1,13),EndTime:c(1,15)},{Id:`${t}3`,Subject:`${t} Demo`,StartTime:c(2,9),EndTime:c(2,10)}],E=[e.jsx(ie,{},"day"),e.jsx(le,{},"week"),e.jsx(ce,{},"workweek"),e.jsx(ue,{},"month"),e.jsx(me,{},"tday"),e.jsx(he,{},"tweek"),e.jsx(pe,{},"tworkweek"),e.jsx(ge,{},"tmonth"),e.jsx(ve,{},"tyear")],b=(t,r,a,m=t.length)=>{const f=(u,l)=>e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("h4",{style:{margin:"0 0 8px"},children:["Scheduler ",String.fromCharCode(65+l)]}),e.jsx(D,{height:"320px",defaultSelectedDate:T,defaultView:u,eventSettings:{dataSource:Se(String.fromCharCode(65+l))},eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,...a?{eventDragArea:a}:{}},children:E})]},l);return e.jsxs("div",{className:"control-section",style:{display:"grid",gap:16},children:[e.jsx("div",{className:"restricted-area",style:{display:"grid",gap:16,...a?{border:"2px dashed #6750a4",padding:8}:{}},children:t.slice(0,m).map(f)}),t.slice(m).map((u,l)=>f(u,m+l)),e.jsx("p",{style:{margin:0,color:"#555"},children:r})]})},Te=(t,r,a)=>b([t,r],a),Oe={title:"Scheduler/External drag and drop/Sources and views"},p={render:()=>Te("Week","Month","Drag events between the two schedulers. When an event is dropped in the other scheduler, it is removed from the source and added to the target.")},g={render:()=>b(["Month","TimelineDay","TimelineMonth"],"Drag events between the three schedulers. A dropped event is removed from the source and added to the target.")},je=[{name:"Teams",field:"TeamId",title:"Team",textField:"Text",idField:"Id",dataSource:[{Id:1,Text:"Design"},{Id:2,Text:"Support"},{Id:3,Text:"Sales"}]}],Ee={resources:["Teams"]},be=t=>[1,2,3].map(r=>({Id:`${t}${r}`,Subject:`${t} task for team ${r}`,TeamId:r,StartTime:c(0,9+r),EndTime:c(0,10+r)})),v={render:()=>e.jsxs("div",{className:"control-section",style:{display:"grid",gap:16},children:[["A","B"].map(t=>e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("h4",{style:{margin:"0 0 8px"},children:["Scheduler ",t]}),e.jsx(D,{height:"320px",defaultSelectedDate:T,defaultView:t==="A"?"Week":"TimelineDay",eventSettings:{dataSource:be(t)},resources:je,group:Ee,eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0},children:E})]},t)),e.jsx("p",{style:{margin:0,color:"#555"},children:"Drag an event to a team row or column of the other scheduler: it takes that team."})]})},xe=Array.from({length:100},(t,r)=>({Id:r+1,Text:`Owner ${r+1}`})),Le=[{name:"Owners",field:"OwnerId",title:"Owner",textField:"Text",idField:"Id",dataSource:xe}],Re={resources:["Owners"]},M=t=>xe.flatMap(r=>[0,1].map(a=>({Id:`${t}${r.Id}-${a}`,Subject:`${t} ${r.Text} task ${a+1}`,OwnerId:r.Id,StartTime:new Date(2017,9,30+a,9+a*2),EndTime:new Date(2017,9,30+a,10+a*2)}))),ke=[e.jsx(ie,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"day"),e.jsx(le,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"week"),e.jsx(ce,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"workweek"),e.jsx(ue,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"month"),e.jsx(me,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tday"),e.jsx(he,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tweek"),e.jsx(pe,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tworkweek"),e.jsx(ge,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tmonth"),e.jsx(ve,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tyear")],Ie=[{dataSource:new I({json:M("A")})},{dataSource:new I({json:M("B")})}],S={render:()=>e.jsxs("div",{className:"control-section",style:{display:"grid",gap:16},children:[["A","B"].map((t,r)=>e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("h4",{style:{margin:"0 0 8px"},children:["Scheduler ",t]}),e.jsx(D,{height:"360px",defaultSelectedDate:T,defaultView:"TimelineWeek",eventSettings:Ie[r],resources:Le,group:Re,eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0},children:ke})]},t)),e.jsx("p",{style:{margin:0,color:"#555"},children:"Owner rows load as they scroll into view. Drag an event to an owner row of the other scheduler."})]})},x={render:()=>b(["Week","Month","TimelineDay"],"Schedulers A and B are inside the drag area. Scheduler C is outside it: a drop there is refused and the event goes back.",".restricted-area",2)},w={render:()=>{const t=()=>{const[r,a]=h.useState([{id:1,Subject:"Call customer",duration:30},{id:2,Subject:"Write report",duration:120},{id:3,Subject:"Team lunch",duration:60}]),m=(s,o)=>{const i=s.currentTarget,n=i.cloneNode(!0),d=i.getBoundingClientRect();n.style.cssText=`position:fixed;left:${d.left}px;top:${d.top}px;width:${d.width}px;pointer-events:none;opacity:.8;z-index:9999`,document.body.appendChild(n);const y=s.clientX-d.left,ye=s.clientY-d.top,L=k=>{n.style.left=`${k.clientX-y}px`,n.style.top=`${k.clientY-ye}px`};De({data:{Subject:o.Subject,duration:o.duration,ExternalId:o.id},clone:n});const R=()=>{document.removeEventListener("mousemove",L),document.removeEventListener("mouseup",R),n.remove()};document.addEventListener("mousemove",L),document.addEventListener("mouseup",R)},[f]=h.useState(()=>({dataSource:Se("S")})),u=h.useRef(null),l=h.useRef(null),j=h.useRef(null),we=s=>{var d,y;const o=s.data,i=s.target;if(!o||s.isOverScheduler||!i||!((d=l.current)!=null&&d.contains(i)))return;const n=Math.max(15,Math.round((new Date(o.EndTime).getTime()-new Date(o.StartTime).getTime())/6e4));j.current={eventId:o.Id,item:{id:o.ExternalId??Date.now(),Subject:o.Subject,duration:n}},(y=u.current)==null||y.deleteEvent(o.Id)},fe=s=>{const o=(s.addedRecords??[]).map(n=>n.ExternalId).filter(Boolean);o.length&&a(n=>n.filter(d=>o.indexOf(d.id)===-1));const i=j.current;i&&(s.deletedRecords??[]).some(n=>((n==null?void 0:n.Id)??n)===i.eventId)&&(j.current=null,a(n=>[...n,i.item]))};return e.jsxs("div",{className:"control-section",style:{display:"grid",gridTemplateColumns:"220px minmax(0, 1fr)",gap:16},children:[e.jsxs("div",{children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"External Events"}),e.jsx("div",{ref:l,style:{border:"1px dashed #ccc",padding:8,minHeight:200},children:r.map(s=>e.jsxs("div",{onMouseDown:o=>m(o,s),style:{padding:8,marginBottom:8,background:"#fff",border:"1px solid #ddd",cursor:"grab",userSelect:"none"},children:[s.Subject," (",s.duration," min)"]},s.id))}),e.jsx("p",{style:{color:"#555"},children:"Drag items to/from the Scheduler. Events dropped here are removed from the Scheduler."})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler"}),e.jsx(D,{ref:u,height:"520px",defaultSelectedDate:T,eventSettings:f,eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0},onDragStop:we,onDataChangeComplete:fe,children:E})]})]})};return e.jsx(t,{})}};var W,C,V,A,$;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => pair('Week', 'Month', 'Drag events between the two schedulers. When an event is dropped in the other scheduler, it is removed from the source and added to the target.')
}`,...(V=(C=p.parameters)==null?void 0:C.docs)==null?void 0:V.source},description:{story:"Scheduler A Week, Scheduler B Month.",...($=(A=p.parameters)==null?void 0:A.docs)==null?void 0:$.description}}};var O,_,N,z,B;g.parameters={...g.parameters,docs:{...(O=g.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => group(['Month', 'TimelineDay', 'TimelineMonth'], 'Drag events between the three schedulers. A dropped event is removed from the source and added to the target.')
}`,...(N=(_=g.parameters)==null?void 0:_.docs)==null?void 0:N.source},description:{story:"Month, TimelineDay and TimelineMonth Schedulers dragging between each other.",...(B=(z=g.parameters)==null?void 0:z.docs)==null?void 0:B.description}}};var U,Y,P,X,H;v.parameters={...v.parameters,docs:{...(U=v.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <div className="control-section" style={{
    display: 'grid',
    gap: 16
  }}>\r
      {['A', 'B'].map((label: string) => <div key={label} style={{
      minWidth: 0
    }}>\r
          <h4 style={{
        margin: '0 0 8px'
      }}>Scheduler {label}</h4>\r
          <Scheduler height="320px" defaultSelectedDate={day} defaultView={label === 'A' ? 'Week' : 'TimelineDay'} eventSettings={{
        dataSource: teamEvents(label)
      }} resources={TEAM_RESOURCES} group={TEAM_GROUP} eventDrag={{
        enable: true,
        externalDrag: true,
        externalDrop: true
      }}>\r
            {ALL_VIEWS}\r
          </Scheduler>\r
        </div>)}\r
      <p style={{
      margin: 0,
      color: '#555'
    }}>Drag an event to a team row or column of the other scheduler: it takes that team.</p>\r
    </div>
}`,...(P=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:P.source},description:{story:"Two Schedulers grouped by team: a dropped event takes the team of the row it lands on.",...(H=(X=v.parameters)==null?void 0:X.docs)==null?void 0:H.description}}};var F,G,J,q,K;S.parameters={...S.parameters,docs:{...(F=S.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <div className="control-section" style={{
    display: 'grid',
    gap: 16
  }}>\r
      {['A', 'B'].map((label: string, i: number) => <div key={label} style={{
      minWidth: 0
    }}>\r
          <h4 style={{
        margin: '0 0 8px'
      }}>Scheduler {label}</h4>\r
          <Scheduler height="360px" defaultSelectedDate={day} defaultView="TimelineWeek" eventSettings={virtualSettings[i]} resources={OWNER_RESOURCES} group={OWNER_GROUP} eventDrag={{
        enable: true,
        externalDrag: true,
        externalDrop: true
      }}>\r
            {VIRTUAL_VIEWS}\r
          </Scheduler>\r
        </div>)}\r
      <p style={{
      margin: 0,
      color: '#555'
    }}>Owner rows load as they scroll into view. Drag an event to an owner row of the other scheduler.</p>\r
    </div>
}`,...(J=(G=S.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Two grouped Schedulers with all views using virtual scrolling and lazy loading: events move between owners.",...(K=(q=S.parameters)==null?void 0:q.docs)==null?void 0:K.description}}};var Q,Z,ee,te,re;x.parameters={...x.parameters,docs:{...(Q=x.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => group(['Week', 'Month', 'TimelineDay'], 'Schedulers A and B are inside the drag area. Scheduler C is outside it: a drop there is refused and the event goes back.', '.restricted-area', 2)
}`,...(ee=(Z=x.parameters)==null?void 0:Z.docs)==null?void 0:ee.source},description:{story:"Three Schedulers, `eventDragArea` holds the first two: the third is outside the area, so a drop there is refused.",...(re=(te=x.parameters)==null?void 0:te.docs)==null?void 0:re.description}}};var ne,oe,ae,se,de;w.parameters={...w.parameters,docs:{...(ne=w.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: () => {
    const Demo: FC = () => {
      const [items, setItems] = useState([{
        id: 1,
        Subject: 'Call customer',
        duration: 30
      }, {
        id: 2,
        Subject: 'Write report',
        duration: 120
      }, {
        id: 3,
        Subject: 'Team lunch',
        duration: 60
      }]);
      const onMouseDown = (e: ReactMouseEvent<HTMLDivElement>, item: {
        id: number;
        Subject: string;
        duration: number;
      }): void => {
        const row = e.currentTarget;
        const clone = row.cloneNode(true) as HTMLElement;
        const rect = row.getBoundingClientRect();
        clone.style.cssText = \`position:fixed;left:\${rect.left}px;top:\${rect.top}px;width:\${rect.width}px;pointer-events:none;opacity:.8;z-index:9999\`;
        document.body.appendChild(clone);
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;
        const follow = (m: globalThis.MouseEvent): void => {
          clone.style.left = \`\${m.clientX - offsetX}px\`;
          clone.style.top = \`\${m.clientY - offsetY}px\`;
        };
        startExternalDrag({
          data: {
            Subject: item.Subject,
            duration: item.duration,
            ExternalId: item.id
          },
          clone
        });
        const up = (): void => {
          document.removeEventListener('mousemove', follow);
          document.removeEventListener('mouseup', up);
          clone.remove();
        };
        document.addEventListener('mousemove', follow);
        document.addEventListener('mouseup', up);
      };
      // A stable data source: a new array on every render would reset the Scheduler data and drop the event just added.
      const [eventSettings] = useState(() => ({
        dataSource: seed('S')
      }));
      // Remove the list item only after the Scheduler has really added it, so a refused drop loses nothing.
      const schedulerRef = useRef<IScheduler>(null);
      const listRef = useRef<HTMLDivElement>(null);
      const movedToList = useRef<{
        eventId: string;
        item: {
          id: number;
          Subject: string;
          duration: number;
        };
      } | null>(null);
      // A Scheduler event released over the list: the Scheduler keeps it, so the app deletes it and then lists it again.
      const onDragStop = (args: SchedulerDragEvent): void => {
        const raw = args.data as Record<string, any> | undefined;
        const target = args.target as HTMLElement | null;
        if (!raw || args.isOverScheduler || !target || !listRef.current?.contains(target)) {
          return;
        }
        const minutes = Math.max(15, Math.round((new Date(raw.EndTime).getTime() - new Date(raw.StartTime).getTime()) / 60000));
        movedToList.current = {
          eventId: raw.Id,
          item: {
            id: raw.ExternalId ?? Date.now(),
            Subject: raw.Subject,
            duration: minutes
          }
        };
        schedulerRef.current?.deleteEvent(raw.Id);
      };
      const onDataChangeComplete = (args: SchedulerDataChangeEvent): void => {
        const ids = (args.addedRecords ?? []).map((record: Record<string, any>) => record.ExternalId).filter(Boolean);
        if (ids.length) {
          setItems(prev => prev.filter(it => ids.indexOf(it.id) === -1));
        }
        const moved = movedToList.current;
        if (moved && (args.deletedRecords ?? []).some((record: any) => (record?.Id ?? record) === moved.eventId)) {
          movedToList.current = null;
          setItems(prev => [...prev, moved.item]);
        }
      };
      return <div className="control-section" style={{
        display: 'grid',
        gridTemplateColumns: '220px minmax(0, 1fr)',
        gap: 16
      }}>\r
          <div>\r
            <h4 style={{
            margin: '0 0 8px'
          }}>External Events</h4>\r
            <div ref={listRef} style={{
            border: '1px dashed #ccc',
            padding: 8,
            minHeight: 200
          }}>\r
              {items.map(it => <div key={it.id} onMouseDown={e => onMouseDown(e, it)} style={{
              padding: 8,
              marginBottom: 8,
              background: '#fff',
              border: '1px solid #ddd',
              cursor: 'grab',
              userSelect: 'none'
            }}>\r
                  {it.Subject} ({it.duration} min)\r
                </div>)}\r
            </div>\r
            <p style={{
            color: '#555'
          }}>Drag items to/from the Scheduler. Events dropped here are removed from the Scheduler.</p>\r
          </div>\r
          <div style={{
          minWidth: 0
        }}>\r
            <h4 style={{
            margin: '0 0 8px'
          }}>Scheduler</h4>\r
            <Scheduler ref={schedulerRef} height="520px" defaultSelectedDate={day} eventSettings={eventSettings} eventDrag={{
            enable: true,
            externalDrag: true,
            externalDrop: true
          }} onDragStop={onDragStop} onDataChangeComplete={onDataChangeComplete}>\r
              {ALL_VIEWS}\r
            </Scheduler>\r
          </div>\r
        </div>;
    };
    return <Demo />;
  }
}`,...(ae=(oe=w.parameters)==null?void 0:oe.docs)==null?void 0:ae.source},description:{story:"A pointer-driven component (the same hand-off works for Grid `rowDragStart`, TreeView `nodeDragStart`, SortableJS `onStart`\r\nand Dragula `drag`): the app calls `startExternalDrag` from the component's own drag start and nothing else.",...(de=(se=w.parameters)==null?void 0:se.docs)==null?void 0:de.description}}};const _e=["WeekToMonth","MonthTimelineDayTimelineMonth","ResourceSchedulers","VirtualScrollingAndLazyLoading","RestrictedDragArea","PointerListToScheduler"];export{g as MonthTimelineDayTimelineMonth,w as PointerListToScheduler,v as ResourceSchedulers,x as RestrictedDragArea,S as VirtualScrollingAndLazyLoading,p as WeekToMonth,_e as __namedExportsOrder,Oe as default};
