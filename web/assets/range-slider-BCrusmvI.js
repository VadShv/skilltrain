import{m as Q,u as ee,a as le,V as ae,b as E,g as Y}from"./VSliderTrack-BNz8DImA.js";import{U as te,cM as se,bU as oe,ap as ne,r as V,aB as ue,aA as re,bX as de,Z as X,a1 as ie,b_ as Z,g as a,F as ce,aW as me,C as pe,d as h,o as S,p as R,j as y,n as $,i,k as ve,h as c,l as v}from"./main-DEUDBe-H.js";import{_ as be}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import{a as k,V as fe}from"./VRow-vbgUqnz1.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";/* empty css              */(function(){try{var e=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},t=new Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="5ca7d48b-56b2-4e94-8955-df3165f0b030",e._sentryDebugIdIdentifier="sentry-dbid-5ca7d48b-56b2-4e94-8955-df3165f0b030")}catch{}})();const _e=te({...se(),...oe(),...Q(),strict:Boolean,modelValue:{type:Array,default:()=>[0,0]}},"VRangeSlider"),w=ne()({name:"VRangeSlider",props:_e(),emits:{"update:focused":e=>!0,"update:modelValue":e=>!0,end:e=>!0,start:e=>!0},setup(e,t){let{slots:n,emit:o}=t;const l=V(),d=V(),g=V(),{rtlClasses:P}=ue();function M(m){if(!l.value||!d.value)return;const p=Y(m,l.value.$el,e.direction),r=Y(m,d.value.$el,e.direction),u=Math.abs(p),b=Math.abs(r);return u<b||u===b&&p<0?l.value.$el:d.value.$el}const F=ee(e),s=re(e,"modelValue",void 0,m=>m!=null&&m.length?m.map(p=>F.roundValue(p)):[0,0]),{activeThumbRef:f,hasLabels:q,max:z,min:j,mousePressed:G,onSliderMousedown:H,onSliderTouchstart:J,position:L,trackContainerRef:K}=le({props:e,steps:F,onSliderStart:()=>{o("start",s.value)},onSliderEnd:m=>{var u;let{value:p}=m;const r=f.value===((u=l.value)==null?void 0:u.$el)?[p,s.value[1]]:[s.value[0],p];!e.strict&&r[0]<r[1]&&(s.value=r),o("end",s.value)},onSliderMove:m=>{var b,D,x,_;let{value:p}=m;const[r,u]=s.value;!e.strict&&r===u&&r!==j.value&&(f.value=p>r?(b=d.value)==null?void 0:b.$el:(D=l.value)==null?void 0:D.$el,(x=f.value)==null||x.focus()),f.value===((_=l.value)==null?void 0:_.$el)?s.value=[Math.min(p,u),u]:s.value=[r,Math.max(r,p)]},getActiveThumb:M}),{isFocused:B,focus:A,blur:W}=de(e),N=X(()=>L(s.value[0])),O=X(()=>L(s.value[1]));return ie(()=>{const m=Z.filterProps(e),p=!!(e.label||n.label||n.prepend);return a(Z,pe({class:["v-slider","v-range-slider",{"v-slider--has-labels":!!n["tick-label"]||q.value,"v-slider--focused":B.value,"v-slider--pressed":G.value,"v-slider--disabled":e.disabled},P.value,e.class],style:e.style,ref:g},m,{focused:B.value}),{...n,prepend:p?r=>{var u,b;return a(ce,null,[((u=n.label)==null?void 0:u.call(n,r))??(e.label?a(me,{class:"v-slider__label",text:e.label},null):void 0),(b=n.prepend)==null?void 0:b.call(n,r)])}:void 0,default:r=>{var D,x;let{id:u,messagesId:b}=r;return a("div",{class:"v-slider__container",onMousedown:H,onTouchstartPassive:J},[a("input",{id:`${u.value}_start`,name:e.name||u.value,disabled:!!e.disabled,readonly:!!e.readonly,tabindex:"-1",value:s.value[0]},null),a("input",{id:`${u.value}_stop`,name:e.name||u.value,disabled:!!e.disabled,readonly:!!e.readonly,tabindex:"-1",value:s.value[1]},null),a(ae,{ref:K,start:N.value,stop:O.value},{"tick-label":n["tick-label"]}),a(E,{ref:l,"aria-describedby":b.value,focused:B&&f.value===((D=l.value)==null?void 0:D.$el),modelValue:s.value[0],"onUpdate:modelValue":_=>s.value=[_,s.value[1]],onFocus:_=>{var T,C,I,U;A(),f.value=(T=l.value)==null?void 0:T.$el,s.value[0]===s.value[1]&&s.value[1]===j.value&&_.relatedTarget!==((C=d.value)==null?void 0:C.$el)&&((I=l.value)==null||I.$el.blur(),(U=d.value)==null||U.$el.focus())},onBlur:()=>{W(),f.value=void 0},min:j.value,max:s.value[1],position:N.value,ripple:e.ripple},{"thumb-label":n["thumb-label"]}),a(E,{ref:d,"aria-describedby":b.value,focused:B&&f.value===((x=d.value)==null?void 0:x.$el),modelValue:s.value[1],"onUpdate:modelValue":_=>s.value=[s.value[0],_],onFocus:_=>{var T,C,I,U;A(),f.value=(T=d.value)==null?void 0:T.$el,s.value[0]===s.value[1]&&s.value[0]===z.value&&_.relatedTarget!==((C=l.value)==null?void 0:C.$el)&&((I=d.value)==null||I.$el.blur(),(U=l.value)==null||U.$el.focus())},onBlur:()=>{W(),f.value=void 0},min:s.value[0],max:z.value,position:O.value,ripple:e.ripple},{"thumb-label":n["thumb-label"]})])}})}),{}}}),Ve=h({__name:"DemoRangeSliderVertical",setup(e){const t=V([20,40]);return(n,o)=>(S(),R(w,{modelValue:y(t),"onUpdate:modelValue":o[0]||(o[0]=l=>$(t)?t.value=l:null),direction:"vertical"},null,8,["modelValue"]))}}),ge=h({__name:"DemoRangeSliderThumbLabel",setup(e){const t=["Winter","Spring","Summer","Fall"],n=["tabler-snowflake","tabler-leaf","tabler-flame","tabler-droplet"],o=V([1,2]);return(l,d)=>(S(),R(w,{modelValue:y(o),"onUpdate:modelValue":d[0]||(d[0]=g=>$(o)?o.value=g:null),tick:t,min:"0",max:"3",step:1,"show-ticks":"always","thumb-label":"","tick-size":"4"},{"thumb-label":i(({modelValue:g})=>[a(ve,{icon:n[g]},null,8,["icon"])]),_:1},8,["modelValue"]))}}),he=h({__name:"DemoRangeSliderStep",setup(e){const t=V([20,40]);return(n,o)=>(S(),R(w,{modelValue:y(t),"onUpdate:modelValue":o[0]||(o[0]=l=>$(t)?t.value=l:null),step:"10"},null,8,["modelValue"]))}}),Se=h({__name:"DemoRangeSliderColor",setup(e){const t=V([10,60]);return(n,o)=>(S(),R(w,{modelValue:y(t),"onUpdate:modelValue":o[0]||(o[0]=l=>$(t)?t.value=l:null),color:"success"},null,8,["modelValue"]))}}),Re=h({__name:"DemoRangeSliderDisabled",setup(e){const t=V([30,60]);return(n,o)=>(S(),R(w,{modelValue:y(t),"onUpdate:modelValue":o[0]||(o[0]=l=>$(t)?t.value=l:null),disabled:"",label:"Disabled"},null,8,["modelValue"]))}}),ke=h({__name:"DemoRangeSliderBasic",setup(e){const t=V([10,60]);return(n,o)=>(S(),R(w,{modelValue:y(t),"onUpdate:modelValue":o[0]||(o[0]=l=>$(t)?t.value=l:null)},null,8,["modelValue"]))}}),ye={ts:`<script setup lang="ts">
const sliderValues = ref([10, 60])
<\/script>

<template>
  <VRangeSlider v-model="sliderValues" />
</template>
`,js:`<script setup>
const sliderValues = ref([
  10,
  60,
])
<\/script>

<template>
  <VRangeSlider v-model="sliderValues" />
</template>
`},$e={ts:`<script lang="ts" setup>
const sliderValues = ref([10, 60])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    color="success"
  />
</template>
`,js:`<script setup>
const sliderValues = ref([
  10,
  60,
])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    color="success"
  />
</template>
`},we={ts:`<script lang="ts" setup>
const slidersValues = ref([30, 60])
<\/script>

<template>
  <VRangeSlider
    v-model="slidersValues"
    disabled
    label="Disabled"
  />
</template>
`,js:`<script setup>
const slidersValues = ref([
  30,
  60,
])
<\/script>

<template>
  <VRangeSlider
    v-model="slidersValues"
    disabled
    label="Disabled"
  />
</template>
`},De={ts:`<script lang="ts" setup>
const sliderValues = ref([20, 40])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    step="10"
  />
</template>
`,js:`<script setup>
const sliderValues = ref([
  20,
  40,
])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    step="10"
  />
</template>
`},xe={ts:`<script lang="ts" setup>
const seasons = ['Winter', 'Spring', 'Summer', 'Fall']
const icons = ['tabler-snowflake', 'tabler-leaf', 'tabler-flame', 'tabler-droplet']
const sliderValues = ref([1, 2])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    :tick="seasons"
    min="0"
    max="3"
    :step="1"
    show-ticks="always"
    thumb-label
    tick-size="4"
  >
    <template #thumb-label="{ modelValue }">
      <VIcon :icon="icons[modelValue]" />
    </template>
  </VRangeSlider>
</template>
`,js:`<script setup>
const seasons = [
  'Winter',
  'Spring',
  'Summer',
  'Fall',
]

const icons = [
  'tabler-snowflake',
  'tabler-leaf',
  'tabler-flame',
  'tabler-droplet',
]

const sliderValues = ref([
  1,
  2,
])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    :tick="seasons"
    min="0"
    max="3"
    :step="1"
    show-ticks="always"
    thumb-label
    tick-size="4"
  >
    <template #thumb-label="{ modelValue }">
      <VIcon :icon="icons[modelValue]" />
    </template>
  </VRangeSlider>
</template>
`},Te={ts:`<script lang="ts" setup>
const sliderValues = ref([20, 40])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    direction="vertical"
  />
</template>
`,js:`<script setup>
const sliderValues = ref([
  20,
  40,
])
<\/script>

<template>
  <VRangeSlider
    v-model="sliderValues"
    direction="vertical"
  />
</template>
`},Ce=c("p",null,[v("The "),c("code",null,"v-slider"),v(" component is a better visualization of the number input.")],-1),Ie=c("p",null,[v("You cannot interact with "),c("code",null,"disabled"),v(" sliders.")],-1),Ue=c("p",null,[v("Use "),c("code",null,"color"),v(" prop to the sets the slider color. "),c("code",null,"track-color"),v(" prop to sets the color of slider's unfilled track.")],-1),Fe=c("p",null,[c("code",null,"v-range-slider"),v(" can have steps other than 1. This can be helpful for some applications where you need to adjust values with more or less accuracy.")],-1),Be=c("p",null,[v(" Using the "),c("code",null,"tick-labels"),v(" prop along with the "),c("code",null,"thumb-label"),v(" slot, you can create a very customized solution. ")],-1),Pe=c("p",null,[v("You can use the "),c("code",null,"vertical"),v(" prop to switch sliders to a vertical orientation. If you need to change the height of the slider, use css.")],-1),Ye=h({__name:"range-slider",setup(e){return(t,n)=>{const o=ke,l=be,d=Re,g=Se,P=he,M=ge,F=Ve;return S(),R(fe,null,{default:i(()=>[a(k,{cols:"12",md:"6"},{default:i(()=>[a(l,{title:"Basic",code:ye},{default:i(()=>[Ce,a(o)]),_:1},8,["code"])]),_:1}),a(k,{cols:"12",md:"6"},{default:i(()=>[a(l,{title:"Disabled",code:we},{default:i(()=>[Ie,a(d)]),_:1},8,["code"])]),_:1}),a(k,{cols:"12",md:"6"},{default:i(()=>[a(l,{title:"Color",code:$e},{default:i(()=>[Ue,a(g)]),_:1},8,["code"])]),_:1}),a(k,{cols:"12",md:"6"},{default:i(()=>[a(l,{title:"Step",code:De},{default:i(()=>[Fe,a(P)]),_:1},8,["code"])]),_:1}),a(k,{cols:"12",md:"6"},{default:i(()=>[a(l,{title:"Thumb label",code:xe},{default:i(()=>[Be,a(M)]),_:1},8,["code"])]),_:1}),a(k,{cols:"12",md:"6"},{default:i(()=>[a(l,{title:"Vertical",code:Te},{default:i(()=>[Pe,a(F)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{Ye as default};
