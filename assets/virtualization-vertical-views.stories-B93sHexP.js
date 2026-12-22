import{j as p}from"./index-BAb0lU6B.js";import{c as u}from"./index-B_7AeP_W.js";import{V as g}from"./vertical-lazy-loading.stories-BjgRI8c-.js";import{C as z,V as d}from"./vertical-virtualization-options.stories-CuIpLTNf.js";import"./index-D5jfS-9e.js";import"./index-lf5wH9A6.js";import"./entry-preview-CAg-Oxe0.js";import"./iframe-vS0J8r6h.js";import"./chunk-XP5HYGXS-BHXC9YeQ.js";import"./entry-preview-docs-DZrLKcDt.js";import"./index-DgH-xKnr.js";import"./agenda-view-QpYRiEsd.js";import"./recurrence-editor-Da63lPP1.js";const{lazyLoadingPageSize:y}=u(g),{CustomizableVirtualizationOptions:C}=u(d),r=z,S=r.argTypes??{};var t;const L=((t=r.parameters)==null?void 0:t.controls)??{},E={title:"Scheduler/Virtualization/Vertical Views",parameters:{layout:"padded"}},a={name:"Customization",args:r.args,argTypes:{...S,resourceCount:{control:{type:"number",min:1,max:1e3,step:1}}},parameters:{...r.parameters,controls:{...L,include:["view","byDate","allowVirtualScrolling","overscanCount","resourceCount","eventsPerResource"]}},render:o=>p.jsx(C,{...o})},e={name:"Lazy Loading",args:{lazyLoadingPageSize:50},argTypes:{lazyLoadingPageSize:{control:{type:"number",min:10,max:200,step:10}}},render:({lazyLoadingPageSize:o})=>p.jsx(y,{batchSize:o})};var n,i,s;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Customization',
  args: verticalCustomization.args,
  argTypes: {
    ...verticalControls,
    resourceCount: {
      control: {
        type: 'number',
        min: 1,
        max: 1000,
        step: 1
      }
    }
  },
  parameters: {
    ...verticalCustomization.parameters,
    controls: {
      ...verticalControlParameters,
      include: ['view', 'byDate', 'allowVirtualScrolling', 'overscanCount', 'resourceCount', 'eventsPerResource']
    }
  },
  render: args => <VerticalCustomizationSample {...args} />
}`,...(s=(i=a.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var m,c,l;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
  }) => <VerticalLazyLoadingSample batchSize={lazyLoadingPageSize} />
}`,...(l=(c=e.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};const _=["Customization","LazyLoading"];export{a as Customization,e as LazyLoading,_ as __namedExportsOrder,E as default};
