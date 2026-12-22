import{j as e}from"./index-BAb0lU6B.js";import{r as l}from"./index-D5jfS-9e.js";import{S as D,D as N,W as V,a as $,M as B,T as F,b as O,d as _,c as H,h as U}from"./agenda-view-Dl3bsS_9.js";import"./recurrence-editor-Da63lPP1.js";/* empty css               */import"./index-lf5wH9A6.js";const g=[e.jsx(N,{},"day"),e.jsx(V,{},"week"),e.jsx($,{},"workweek"),e.jsx(B,{},"month"),e.jsx(F,{},"tday"),e.jsx(O,{},"tweek"),e.jsx(_,{},"tworkweek"),e.jsx(H,{},"tmonth"),e.jsx(U,{},"tyear")],m={id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"},S=(n,t="")=>{const r=(v,j,s=0)=>new Date(v.getFullYear(),v.getMonth(),v.getDate(),j,s),i=new Date(n);i.setDate(n.getDate()-1);const o=new Date(n);o.setDate(n.getDate()+1);const c=new Date(n);c.setDate(n.getDate()+2);const h=new Date(n);h.setDate(n.getDate()+3);const p=new Date(n);p.setDate(n.getDate()+4);const f=new Date(n);return f.setDate(n.getDate()+5),[{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Offsite (All day)`,StartTime:new Date(i.getFullYear(),i.getMonth(),i.getDate()),EndTime:new Date(i.getFullYear(),i.getMonth(),i.getDate()),IsAllDay:!0,Location:"Offsite",Description:`${t} company offsite - previous day`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Standup`,StartTime:r(o,8),EndTime:r(o,10,30),IsAllDay:!1,Location:"Online",Description:`${t} daily standup`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Deployment`,StartTime:r(n,1),EndTime:r(n,3),IsAllDay:!1,Location:"Data Center",Description:`${t} overnight deployment spanning into next day`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Follow-up`,StartTime:r(o,15),EndTime:r(o,16),IsAllDay:!1,Location:"Headquarters",Description:`${t} post-event follow-up on next day`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Kickoff Meeting`,StartTime:r(i,10),EndTime:r(i,11),IsAllDay:!1,Location:"Conference Room 1",Description:`${t} project kickoff on Oct 29`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Planning Session`,StartTime:r(n,12),EndTime:r(n,13),IsAllDay:!1,Location:"War Room",Description:`${t} sprint planning on Oct 30`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Customer Demo`,StartTime:r(o,11),EndTime:r(o,12),IsAllDay:!1,Location:"Online",Description:`${t} product demo on Oct 31`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Design Review`,StartTime:r(c,14),EndTime:r(c,15,30),IsAllDay:!1,Location:"Design Lab",Description:`${t} design review on Nov 1`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Code Freeze`,StartTime:r(h,16),EndTime:r(h,18),IsAllDay:!1,Location:"Repository",Description:`${t} code freeze preparations on Nov 2`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Retrospective`,StartTime:r(p,10),EndTime:r(p,11,30),IsAllDay:!1,Location:"Conference Room 2",Description:`${t} sprint retrospective on Nov 3`},{Id:Math.random().toString(36).slice(2)+Date.now().toString(36),Subject:`${t} Team Outing`,StartTime:r(f,12),EndTime:r(f,14),IsAllDay:!1,Location:"City Park",Description:`${t} team outing on Nov 4`}]},z=()=>{const n=l.useRef(null),t=l.useRef(null),r={dataSource:S(new Date(2017,9,30),"A"),fields:m},i={dataSource:S(new Date(2017,9,30),"B"),fields:m};return e.jsxs("div",{className:"control-section",children:[e.jsxs("div",{className:"schedulers-container",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler A"}),e.jsx(D,{className:"sf-first",ref:n,height:"550px",width:"100%",defaultSelectedDate:new Date(2017,9,30),defaultView:"Week",eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,eventDragArea:".schedulers-container",interval:15},eventSettings:r,children:g})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler B"}),e.jsx(D,{className:"sf-second",ref:t,height:"550px",width:"100%",defaultSelectedDate:new Date(2017,9,30),defaultView:"Week",eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,eventDragArea:".schedulers-container",interval:15},eventSettings:i,children:g})]})]}),e.jsx("p",{style:{marginTop:12,color:"#555"},children:"Drag events between the two schedulers. When an event is dropped in the other scheduler, it is removed from the source and added to the target."})]})},Q={title:"Scheduler/External Drag & Drop",parameters:{layout:"padded"},tags:["autodocs"]},w={render:()=>e.jsx(z,{})},E={render:()=>{const n=()=>{const t=l.useRef(null),r=l.useRef(null),i=l.useRef(null),o={dataSource:S(new Date(2017,9,30),"A"),fields:m},c={dataSource:S(new Date(2017,9,30),"B"),fields:m},h={dataSource:S(new Date(2017,9,30),"C"),fields:m};return e.jsx("div",{className:"control-section",children:e.jsxs("div",{className:"schedulers-container",style:{display:"grid",gridTemplateColumns:"1fr",gap:16},children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler A"}),e.jsx(D,{className:"sf-first",ref:t,height:"400px",width:"100%",defaultSelectedDate:new Date(2017,9,30),defaultView:"Week",eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,eventDragArea:".schedulers-container"},eventSettings:o,children:g})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler B"}),e.jsx(D,{className:"sf-second",ref:r,height:"350px",width:"100%",defaultSelectedDate:new Date(2017,9,30),defaultView:"Week",eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,eventDragArea:".schedulers-container"},eventSettings:c,children:g})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler C"}),e.jsx(D,{className:"sf-third",ref:i,height:"400px",width:"100%",defaultSelectedDate:new Date(2017,9,30),defaultView:"Week",eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,eventDragArea:".schedulers-container"},eventSettings:h,children:g})]})]})})};return e.jsx(n,{})}},y={render:()=>{const n=()=>{const t=l.useRef(null),r=l.useRef(null),[i,o]=l.useState([{id:"ext-1",Subject:"Interview",Description:"Candidate interview",Duration:60},{id:"ext-2",Subject:"Lunch",Description:"Team lunch",Duration:60},{id:"ext-3",Subject:"Code Review",Description:"Review PRs",Duration:30}]),c=l.useRef(null),[h]=l.useState(S(new Date(2017,9,30),"E")),p=(s,a)=>{const u={ExternalId:a.id,Subject:a.Subject,Description:a.Description,duration:a.Duration};s.dataTransfer.setData("application/json",JSON.stringify(u)),s.dataTransfer.effectAllowed="copy"},f=s=>{var d;const a=s.data;if(!a||s.isOverScheduler)return;const u=s.target||null;if(r.current&&u&&r.current.contains(u)){const x=Math.max(15,Math.round((new Date(a.EndTime).getTime()-new Date(a.StartTime).getTime())/6e4));c.current={id:"ext-"+a.Id,Subject:a.Subject,Description:a.Description??"",Duration:x,eventId:a.Id},(d=t.current)==null||d.deleteEvent(a.Id)}},v=s=>{const a=(s.addedRecords??[]).map(d=>d.ExternalId).filter(Boolean);a.length&&o(d=>d.filter(x=>a.indexOf(x.id)===-1));const u=c.current;if(u&&(s.deletedRecords??[]).some(d=>((d==null?void 0:d.Id)??(d==null?void 0:d.id)??d)===u.eventId)){c.current=null;const{eventId:d,...x}=u;o(M=>[...M,x])}},j={dataSource:h,fields:m};return e.jsx("div",{className:"control-section",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"220px 1fr",gap:16},children:[e.jsxs("div",{children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"External Events"}),e.jsx("div",{className:"external-list",ref:r,style:{border:"1px dashed #ccc",padding:8,minHeight:200},children:i.map(s=>e.jsxs("div",{draggable:!0,onDragStart:a=>p(a,s),style:{padding:8,marginBottom:8,background:"#fff",cursor:"grab",border:"1px solid #ddd"},children:[e.jsx("strong",{children:s.Subject}),e.jsx("div",{style:{fontSize:12,color:"#666"},children:s.Description})]},s.id))}),e.jsx("p",{style:{marginTop:12,color:"#555"},children:"Drag items to/from the Scheduler. Events dropped here are removed from the Scheduler."})]}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("h4",{style:{margin:"0 0 8px"},children:"Scheduler"}),e.jsx(D,{ref:t,height:"550px",width:"100%",defaultSelectedDate:new Date(2017,9,30),defaultView:"Week",eventDrag:{enable:!0,externalDrag:!0,externalDrop:!0,eventDragArea:".control-section",interval:15},eventSettings:j,onDragStop:f,onDataChangeComplete:v,children:g})]})]})})};return e.jsx(n,{})}};var T,I,R;w.parameters={...w.parameters,docs:{...(T=w.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <TwoSchedulerExternalDnd />
}`,...(R=(I=w.parameters)==null?void 0:I.docs)==null?void 0:R.source}}};var A,L,C;E.parameters={...E.parameters,docs:{...(A=E.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => {
    const ThreeSchedulerExternalDnd: FC = () => {
      const schedulerARef = useRef<IScheduler>(null);
      const schedulerBRef = useRef<IScheduler>(null);
      const schedulerCRef = useRef<IScheduler>(null);
      const schedulerAEventSettings = {
        dataSource: makeEventsForDate(new Date(2017, 9, 30), 'A'),
        fields: SCHEDULER_FIELDS
      };
      const schedulerBEventSettings = {
        dataSource: makeEventsForDate(new Date(2017, 9, 30), 'B'),
        fields: SCHEDULER_FIELDS
      };
      const schedulerCEventSettings = {
        dataSource: makeEventsForDate(new Date(2017, 9, 30), 'C'),
        fields: SCHEDULER_FIELDS
      };
      return <div className="control-section">\r
          <div className="schedulers-container" style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 16
        }}>\r
            <div style={{
            minWidth: 0
          }}>\r
              <h4 style={{
              margin: '0 0 8px'
            }}>Scheduler A</h4>\r
              <Scheduler className='sf-first' ref={schedulerARef} height={'400px'} width={'100%'} defaultSelectedDate={new Date(2017, 9, 30)} defaultView={'Week'} eventDrag={{
              enable: true,
              externalDrag: true,
              externalDrop: true,
              eventDragArea: '.schedulers-container'
            }} eventSettings={schedulerAEventSettings}>\r
                {ALL_VIEWS}\r
              </Scheduler>\r
            </div>\r
\r
            <div style={{
            minWidth: 0
          }}>\r
              <h4 style={{
              margin: '0 0 8px'
            }}>Scheduler B</h4>\r
              <Scheduler className='sf-second' ref={schedulerBRef} height={'350px'} width={'100%'} defaultSelectedDate={new Date(2017, 9, 30)} defaultView={'Week'} eventDrag={{
              enable: true,
              externalDrag: true,
              externalDrop: true,
              eventDragArea: '.schedulers-container'
            }} eventSettings={schedulerBEventSettings}>\r
                {ALL_VIEWS}\r
              </Scheduler>\r
            </div>\r
\r
            <div style={{
            minWidth: 0
          }}>\r
              <h4 style={{
              margin: '0 0 8px'
            }}>Scheduler C</h4>\r
              <Scheduler className='sf-third' ref={schedulerCRef} height={'400px'} width={'100%'} defaultSelectedDate={new Date(2017, 9, 30)} defaultView={'Week'} eventDrag={{
              enable: true,
              externalDrag: true,
              externalDrop: true,
              eventDragArea: '.schedulers-container'
            }} eventSettings={schedulerCEventSettings}>\r
                {ALL_VIEWS}\r
              </Scheduler>\r
            </div>\r
          </div>\r
        </div>;
    };
    return <ThreeSchedulerExternalDnd />;
  }
}`,...(C=(L=E.parameters)==null?void 0:L.docs)==null?void 0:C.source}}};var W,k,b;y.parameters={...y.parameters,docs:{...(W=y.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => {
    const ExternalListToSchedulerComp: FC = () => {
      const schedulerRef = useRef<IScheduler>(null);
      const externalWrapperRef = useRef<HTMLDivElement>(null);
      const [externalItems, setExternalItems] = useState([{
        id: 'ext-1',
        Subject: 'Interview',
        Description: 'Candidate interview',
        Duration: 60
      }, {
        id: 'ext-2',
        Subject: 'Lunch',
        Description: 'Team lunch',
        Duration: 60
      }, {
        id: 'ext-3',
        Subject: 'Code Review',
        Description: 'Review PRs',
        Duration: 30
      }]);
      const movedToList = useRef<{
        id: string;
        Subject: string;
        Description: string;
        Duration: number;
        eventId: string;
      } | null>(null);
      const [schedulerEvents] = useState(makeEventsForDate(new Date(2017, 9, 30), 'E'));

      // The Scheduler accepts the drop itself (externalDrop): it reads the JSON in its own field names and adds the event.
      const onExternalDragStart = (e: React.DragEvent, item: any) => {
        const payload = {
          ExternalId: item.id,
          Subject: item.Subject,
          Description: item.Description,
          duration: item.Duration
        };
        e.dataTransfer.setData('application/json', JSON.stringify(payload));
        e.dataTransfer.effectAllowed = 'copy';
      };
      const onSchedulerDragStop = (args: SchedulerDragEvent): void => {
        const raw = args.data as any;
        if (!raw) {
          return;
        }
        // An item of the list dropped on a cell is added by the Scheduler; the list is updated in onDataChangeComplete.
        if (args.isOverScheduler) {
          return;
        }
        const targetEl = args.target as HTMLElement || null;
        if (externalWrapperRef.current && targetEl && externalWrapperRef.current.contains(targetEl)) {
          // A Scheduler event was dropped on the list: the Scheduler keeps it, so the app deletes it and then lists it.
          const durationMin = Math.max(15, Math.round((new Date(raw.EndTime).getTime() - new Date(raw.StartTime).getTime()) / 60000));
          movedToList.current = {
            id: 'ext-' + raw.Id,
            Subject: raw.Subject,
            Description: raw.Description ?? '',
            Duration: durationMin,
            eventId: raw.Id
          };
          schedulerRef.current?.deleteEvent(raw.Id);
        }
      };

      // Update the list only after the Scheduler really added or deleted the event, so a refused drop loses nothing.
      const onDataChangeComplete = (args: SchedulerDataChangeEvent): void => {
        const ids = (args.addedRecords ?? []).map((record: Record<string, any>) => record.ExternalId).filter(Boolean);
        if (ids.length) {
          setExternalItems(prev => prev.filter(it => ids.indexOf(it.id) === -1));
        }
        const moved = movedToList.current;
        // The deleted records are the ids (or the records) that were passed to deleteEvent.
        if (moved && (args.deletedRecords ?? []).some((record: any) => (record?.Id ?? record?.id ?? record) === moved.eventId)) {
          movedToList.current = null;
          const {
            eventId,
            ...item
          } = moved;
          setExternalItems(prev => [...prev, item]);
        }
      };
      const eventSettings = {
        dataSource: schedulerEvents,
        fields: SCHEDULER_FIELDS
      };
      return <div className="control-section">\r
          <div style={{
          display: 'grid',
          gridTemplateColumns: '220px 1fr',
          gap: 16
        }}>\r
            <div>\r
              <h4 style={{
              margin: '0 0 8px'
            }}>External Events</h4>\r
              <div className="external-list" ref={externalWrapperRef} style={{
              border: '1px dashed #ccc',
              padding: 8,
              minHeight: 200
            }}>\r
                {externalItems.map(it => <div key={it.id} draggable onDragStart={e => onExternalDragStart(e, it)} style={{
                padding: 8,
                marginBottom: 8,
                background: '#fff',
                cursor: 'grab',
                border: '1px solid #ddd'
              }}>\r
                    <strong>{it.Subject}</strong>\r
                    <div style={{
                  fontSize: 12,
                  color: '#666'
                }}>{it.Description}</div>\r
                  </div>)}\r
              </div>\r
              <p style={{
              marginTop: 12,
              color: '#555'
            }}>\r
                Drag items to/from the Scheduler. Events dropped here are removed from the Scheduler.\r
              </p>\r
            </div>\r
\r
            <div style={{
            minWidth: 0
          }}>\r
              <h4 style={{
              margin: '0 0 8px'
            }}>Scheduler</h4>\r
              <Scheduler ref={schedulerRef} height={'550px'} width={'100%'} defaultSelectedDate={new Date(2017, 9, 30)} defaultView={'Week'} eventDrag={{
              enable: true,
              externalDrag: true,
              externalDrop: true,
              eventDragArea: '.control-section',
              interval: 15
            }} eventSettings={eventSettings} onDragStop={onSchedulerDragStop} onDataChangeComplete={onDataChangeComplete}>\r
                {ALL_VIEWS}\r
              </Scheduler>\r
            </div>\r
          </div>\r
        </div>;
    };
    return <ExternalListToSchedulerComp />;
  }
}`,...(b=(k=y.parameters)==null?void 0:k.docs)==null?void 0:b.source}}};const X=["SchedulerToScheduler","ThreeSchedulersExternalDnd","ExternalListToScheduler"];export{y as ExternalListToScheduler,w as SchedulerToScheduler,E as ThreeSchedulersExternalDnd,X as __namedExportsOrder,Q as default};
