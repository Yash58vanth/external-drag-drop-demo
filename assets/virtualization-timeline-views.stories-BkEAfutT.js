import{j as c}from"./index-BAb0lU6B.js";import{c as u}from"./index-B_7AeP_W.js";import{T as g}from"./timeline-virtualization.stories-BUjp-5I_.js";import{C as z,T as d}from"./timeline-virtualization-options.stories-BJRkv6fc.js";import"./index-D5jfS-9e.js";import"./index-lf5wH9A6.js";import"./entry-preview-CAg-Oxe0.js";import"./iframe-vS0J8r6h.js";import"./chunk-XP5HYGXS-BHXC9YeQ.js";import"./entry-preview-docs-DZrLKcDt.js";import"./index-DgH-xKnr.js";import"./agenda-view-QpYRiEsd.js";import"./recurrence-editor-Da63lPP1.js";const{lazyLoadingPageSize:y}=u(g),{CustomizableVirtualizationOptions:S}=u(d),o=z,C=o.argTypes??{};var r;const L=((r=o.parameters)==null?void 0:r.controls)??{},k={title:"Scheduler/Virtualization/Timeline Views",parameters:{layout:"padded"}},e={name:"Customization",args:o.args,argTypes:{...C,scenario:{control:"select",options:["Local flat resources","Expandable resource groups"]},resourceRowCount:{control:{type:"number",min:1,max:5e3,step:1}},eventsPerRow:{control:{type:"number",min:1,max:10,step:1}}},parameters:{...o.parameters,controls:{...L,include:["scenario","view","allowVirtualScrolling","overscanCount","maxEventsStack","rowAutoHeight","resourceRowCount","eventsPerRow"]}},render:a=>c.jsx(S,{...a})},n={name:"Lazy Loading",args:{lazyLoadingPageSize:50},argTypes:{lazyLoadingPageSize:{control:{type:"number",min:10,max:200,step:10}}},render:({lazyLoadingPageSize:a})=>c.jsx(y,{batchSize:a})};var t,i,s;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'Customization',
  args: timelineCustomization.args,
  argTypes: {
    ...timelineControls,
    scenario: {
      control: 'select',
      options: ['Local flat resources', 'Expandable resource groups']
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
  },
  parameters: {
    ...timelineCustomization.parameters,
    controls: {
      ...timelineControlParameters,
      include: ['scenario', 'view', 'allowVirtualScrolling', 'overscanCount', 'maxEventsStack', 'rowAutoHeight', 'resourceRowCount', 'eventsPerRow']
    }
  },
  render: args => <TimelineCustomizationSample {...args} />
}`,...(s=(i=e.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var m,l,p;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Lazy Loading',
  args: {
    lazyLoadingPageSize: 50
  },
  argTypes: {
    lazyLoadingPageSize: {
      control: {
        type: 'number',
        min: 10,
        max: 200,
        step: 10
      }
    }
  },
  render: ({
    lazyLoadingPageSize
  }) => <TimelineLazyLoadingSample batchSize={lazyLoadingPageSize} />
}`,...(p=(l=n.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};const A=["Customization","LazyLoading"];export{e as Customization,n as LazyLoading,A as __namedExportsOrder,k as default};
