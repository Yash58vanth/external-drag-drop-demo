import{j as e}from"./index-BAb0lU6B.js";import{r as h}from"./index-D5jfS-9e.js";import{S as D,D as te,W as ne,a as re,M as oe,T as ae,b as se,d as de,c as ie,h as le,s as ve}from"./agenda-view-BdV-UzGD.js";import{D as R}from"./recurrence-editor-DVvUo9OH.js";/* empty css               */import"./index-lf5wH9A6.js";const j=new Date(2017,9,30),u=(t,r)=>new Date(2017,9,30+t,r),ce=t=>[{Id:`${t}1`,Subject:`${t} Planning`,StartTime:u(0,10),EndTime:u(0,11)},{Id:`${t}2`,Subject:`${t} Review`,StartTime:u(1,13),EndTime:u(1,15)},{Id:`${t}3`,Subject:`${t} Demo`,StartTime:u(2,9),EndTime:u(2,10)}],ue=[e.jsx(te,{},"day"),e.jsx(ne,{},"week"),e.jsx(re,{},"workweek"),e.jsx(oe,{},"month"),e.jsx(ae,{},"tday"),e.jsx(se,{},"tweek"),e.jsx(de,{},"tworkweek"),e.jsx(ie,{},"tmonth"),e.jsx(le,{},"tyear")],T=(t,r,a,m=t.length)=>{const w=(c,l)=>e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("h4",{style:{margin:"0 0 8px"},children:["Scheduler ",String.fromCharCode(65+l)]}),e.jsx(D,{height:"320px",defaultSelectedDate:j,defaultView:c,eventSettings:{dataSource:ce(String.fromCharCode(65+l))},eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,...a?{eventDragArea:a}:{}},children:ue})]},l);return e.jsxs("div",{className:"control-section",style:{display:"grid",gap:16},children:[e.jsx("div",{className:"restricted-area",style:{display:"grid",gap:16,...a?{border:"2px dashed #6750a4",padding:8}:{}},children:t.slice(0,m).map(w)}),t.slice(m).map((c,l)=>w(c,m+l)),e.jsx("p",{style:{margin:0,color:"#555"},children:r})]})},Se=(t,r,a)=>T([t,r],a),Re={title:"Scheduler/External drag and drop/Sources and views"},p={render:()=>Se("Week","Month","Drag events between the two schedulers. When an event is dropped in the other scheduler, it is removed from the source and added to the target.")},g={render:()=>T(["Month","TimelineDay","TimelineMonth"],"Drag events between the three schedulers. A dropped event is removed from the source and added to the target.")},me=Array.from({length:100},(t,r)=>({Id:r+1,Text:`Owner ${r+1}`})),xe=[{name:"Owners",field:"OwnerId",title:"Owner",textField:"Text",idField:"Id",dataSource:me}],we={resources:["Owners"]},I=t=>me.flatMap(r=>[0,1].map(a=>({Id:`${t}${r.Id}-${a}`,Subject:`${t} ${r.Text} task ${a+1}`,OwnerId:r.Id,StartTime:new Date(2017,9,30+a,9+a*2),EndTime:new Date(2017,9,30+a,10+a*2)}))),fe=[e.jsx(te,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"day"),e.jsx(ne,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"week"),e.jsx(re,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"workweek"),e.jsx(oe,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"month"),e.jsx(ae,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tday"),e.jsx(se,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tweek"),e.jsx(de,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tworkweek"),e.jsx(ie,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tmonth"),e.jsx(le,{allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!0},"tyear")],ye=[{dataSource:new R({json:I("A")})},{dataSource:new R({json:I("B")})}],v={render:()=>e.jsxs("div",{className:"control-section",style:{display:"grid",gap:16},children:[["A","B"].map((t,r)=>e.jsxs("div",{style:{minWidth:0},children:[e.jsxs("h4",{style:{margin:"0 0 8px"},children:["Scheduler ",t]}),e.jsx(D,{height:"360px",defaultSelectedDate:j,defaultView:"TimelineWeek",eventSettings:ye[r],resources:xe,group:we,eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0},children:fe})]},t)),e.jsx("p",{style:{margin:0,color:"#555"},children:"Owner rows load as they scroll into view. Drag an event to an owner row of the other scheduler."})]})},S={render:()=>T(["Week","Month","TimelineDay"],"Schedulers A and B are inside the drag area. Scheduler C is outside it: a drop there is refused and the event goes back.",".restricted-area",2)},x={render:()=>{const t=()=>{const[r,a]=h.useState([{id:1,Subject:"Call customer",duration:30},{id:2,Subject:"Write report",duration:120},{id:3,Subject:"Team lunch",duration:60}]),m=(s,o)=>{const i=s.currentTarget,n=i.cloneNode(!0),d=i.getBoundingClientRect();n.style.cssText=`position:fixed;left:${d.left}px;top:${d.top}px;width:${d.width}px;pointer-events:none;opacity:.8;z-index:9999`,document.body.appendChild(n);const f=s.clientX-d.left,ge=s.clientY-d.top,b=L=>{n.style.left=`${L.clientX-f}px`,n.style.top=`${L.clientY-ge}px`};ve({data:{Subject:o.Subject,duration:o.duration,ExternalId:o.id},clone:n});const E=()=>{document.removeEventListener("mousemove",b),document.removeEventListener("mouseup",E),n.remove()};document.addEventListener("mousemove",b),document.addEventListener("mouseup",E)},[w]=h.useState(()=>({dataSource:ce("S")})),c=h.useRef(null),l=h.useRef(null),y=h.useRef(null),he=s=>{var d,f;const o=s.data,i=s.target;if(!o||s.isOverScheduler||!i||!((d=l.current)!=null&&d.contains(i)))return;const n=Math.max(15,Math.round((new Date(o.EndTime).getTime()-new Date(o.StartTime).getTime())/6e4));y.current={eventId:o.Id,item:{id:o.ExternalId??Date.now(),Subject:o.Subject,duration:n}},(f=c.current)==null||f.deleteEvent(o.Id)},pe=s=>{const o=(s.addedRecords??[]).map(n=>n.ExternalId).filter(Boolean);o.length&&a(n=>n.filter(d=>o.indexOf(d.id)===-1));const i=y.current;i&&(s.deletedRecords??[]).some(n=>((n==null?void 0:n.Id)??n)===i.eventId)&&(y.current=null,a(n=>[...n,i.item]))};return e.jsxs("div",{className:"control-section",style:{display:"grid",gridTemplateColumns:"220px minmax(0, 1fr)",gap:16},children:[e.jsxs("div",{children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"External Events"}),e.jsx("div",{ref:l,style:{border:"1px dashed #ccc",padding:8,minHeight:200},children:r.map(s=>e.jsxs("div",{onMouseDown:o=>m(o,s),style:{padding:8,marginBottom:8,background:"#fff",border:"1px solid #ddd",cursor:"grab",userSelect:"none"},children:[s.Subject," (",s.duration," min)"]},s.id))}),e.jsx("p",{style:{color:"#555"},children:"Drag items to/from the Scheduler. Events dropped here are removed from the Scheduler."})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler"}),e.jsx(D,{ref:c,height:"520px",defaultSelectedDate:j,eventSettings:w,eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0},onDragStop:he,onDataChangeComplete:pe,children:ue})]})]})};return e.jsx(t,{})}};var M,k,C,W,V;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => pair('Week', 'Month', 'Drag events between the two schedulers. When an event is dropped in the other scheduler, it is removed from the source and added to the target.')
}`,...(C=(k=p.parameters)==null?void 0:k.docs)==null?void 0:C.source},description:{story:"Scheduler A Week, Scheduler B Month.",...(V=(W=p.parameters)==null?void 0:W.docs)==null?void 0:V.description}}};var $,O,A,z,N;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => group(['Month', 'TimelineDay', 'TimelineMonth'], 'Drag events between the three schedulers. A dropped event is removed from the source and added to the target.')
}`,...(A=(O=g.parameters)==null?void 0:O.docs)==null?void 0:A.source},description:{story:"Month, TimelineDay and TimelineMonth Schedulers dragging between each other.",...(N=(z=g.parameters)==null?void 0:z.docs)==null?void 0:N.description}}};var B,_,Y,X,H;v.parameters={...v.parameters,docs:{...(B=v.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(Y=(_=v.parameters)==null?void 0:_.docs)==null?void 0:Y.source},description:{story:"Two grouped Schedulers with all views using virtual scrolling and lazy loading: events move between owners.",...(H=(X=v.parameters)==null?void 0:X.docs)==null?void 0:H.description}}};var U,P,F,G,J;S.parameters={...S.parameters,docs:{...(U=S.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => group(['Week', 'Month', 'TimelineDay'], 'Schedulers A and B are inside the drag area. Scheduler C is outside it: a drop there is refused and the event goes back.', '.restricted-area', 2)
}`,...(F=(P=S.parameters)==null?void 0:P.docs)==null?void 0:F.source},description:{story:"Three Schedulers, `eventDragArea` holds the first two: the third is outside the area, so a drop there is refused.",...(J=(G=S.parameters)==null?void 0:G.docs)==null?void 0:J.description}}};var q,K,Q,Z,ee;x.parameters={...x.parameters,docs:{...(q=x.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(Q=(K=x.parameters)==null?void 0:K.docs)==null?void 0:Q.source},description:{story:"A pointer-driven component (the same hand-off works for Grid `rowDragStart`, TreeView `nodeDragStart`, SortableJS `onStart`\r\nand Dragula `drag`): the app calls `startExternalDrag` from the component's own drag start and nothing else.",...(ee=(Z=x.parameters)==null?void 0:Z.docs)==null?void 0:ee.description}}};const Ie=["WeekToMonth","MonthTimelineDayTimelineMonth","VirtualScrollingAndLazyLoading","RestrictedDragArea","PointerListToScheduler"];export{g as MonthTimelineDayTimelineMonth,x as PointerListToScheduler,S as RestrictedDragArea,v as VirtualScrollingAndLazyLoading,p as WeekToMonth,Ie as __namedExportsOrder,Re as default};
