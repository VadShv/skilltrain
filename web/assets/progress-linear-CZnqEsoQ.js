import{a$ as _,o as m,f as g,g as e,bm as s,d as y,r as f,j as v,n as h,i as a,h as o,t as L,p as b,N as B,bz as $,w as I,l}from"./main-DEUDBe-H.js";import{_ as M}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import{a as p,V as D}from"./VRow-vbgUqnz1.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";/* empty css              */(function(){try{var t=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},r=new Error().stack;r&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[r]="7a466706-deea-4322-aa14-6b22cc365370",t._sentryDebugIdIdentifier="sentry-dbid-7a466706-deea-4322-aa14-6b22cc365370")}catch{}})();const x={},U={class:"demo-space-y"};function j(t,r){return m(),g("div",U,[e(s,{color:"rgb(var(--v-theme-primary))","model-value":"75",striped:""}),e(s,{color:"rgb(var(--v-theme-success))","model-value":"55",striped:""}),e(s,{color:"rgb(var(--v-theme-warning))","model-value":"35",striped:""})])}const T=_(x,[["render",j]]),C={class:"demo-space-y"},R=y({__name:"DemoProgressLinearSlots",setup(t){const r=f(20),c=f(33),i=f(78);return(d,u)=>(m(),g("div",C,[e(s,{modelValue:v(i),"onUpdate:modelValue":u[0]||(u[0]=n=>h(i)?i.value=n:null),color:"primary",height:"8"},null,8,["modelValue"]),e(s,{modelValue:v(r),"onUpdate:modelValue":u[1]||(u[1]=n=>h(r)?r.value=n:null),color:"primary",height:"20"},{default:a(({value:n})=>[o("span",null,L(Math.ceil(n))+"%",1)]),_:1},8,["modelValue"]),e(s,{modelValue:v(c),"onUpdate:modelValue":u[2]||(u[2]=n=>h(c)?c.value=n:null),height:"20",color:"primary"},{default:a(()=>[o("span",null,L(Math.ceil(v(c)))+"%",1)]),_:1},8,["modelValue"])]))}}),S={},N={class:"demo-space-y"};function E(t,r){return m(),g("div",N,[e(s,{"model-value":"78",height:"8",color:"primary",rounded:!1}),e(s,{"model-value":"20",color:"primary",height:"20",rounded:!1}),e(s,{"model-value":"33",height:"20",color:"primary",rounded:!1})])}const Y=_(S,[["render",E]]),z={};function A(t,r){return m(),b(s,{color:"primary",indeterminate:"",reverse:""})}const q=_(z,[["render",A]]),F={};function G(t,r){return m(),b(s,{indeterminate:"",color:"primary"})}const H=_(F,[["render",G]]),J={class:"demo-space-y"},K=y({__name:"DemoProgressLinearBuffering",setup(t){const r=f(10),c=f(20),i=f(),d=()=>{clearInterval(i.value),i.value=setInterval(()=>{r.value+=Math.random()*10+5,c.value+=Math.random()*10+6},2e3)};return B(d),$(()=>{clearInterval(i.value)}),I(r,()=>{if(r.value<100)return!1;r.value=0,c.value=10,d()}),(u,n)=>(m(),g("div",J,[e(s,{modelValue:v(r),"onUpdate:modelValue":n[0]||(n[0]=V=>h(r)?r.value=V:null),color:"primary","buffer-value":v(c)},null,8,["modelValue","buffer-value"])]))}}),O={},Q={class:"demo-space-y"};function W(t,r){return m(),g("div",Q,[e(s,{"model-value":"15",color:"primary"}),e(s,{"model-value":"30",color:"secondary"}),e(s,{"model-value":"45",color:"success"})])}const X=_(O,[["render",W]]),Z={ts:`<script setup lang="ts">
const modelValue = ref(10)
const bufferValue = ref(20)
const interval = ref()

const startBuffer = () => {
  clearInterval(interval.value)

  interval.value = setInterval(() => {
    modelValue.value += Math.random() * (15 - 5) + 5
    bufferValue.value += Math.random() * (15 - 5) + 6
  }, 2000)
}

onMounted(startBuffer)

onBeforeUnmount(() => {
  clearInterval(interval.value)
})

watch(modelValue, () => {
  if (modelValue.value < 100)
    return false

  modelValue.value = 0
  bufferValue.value = 10
  startBuffer()
})
<\/script>

<template>
  <div class="demo-space-y">
    <VProgressLinear
      v-model="modelValue"
      color="primary"
      :buffer-value="bufferValue"
    />
  </div>
</template>
`,js:`<script setup>
const modelValue = ref(10)
const bufferValue = ref(20)
const interval = ref()

const startBuffer = () => {
  clearInterval(interval.value)
  interval.value = setInterval(() => {
    modelValue.value += Math.random() * (15 - 5) + 5
    bufferValue.value += Math.random() * (15 - 5) + 6
  }, 2000)
}

onMounted(startBuffer)
onBeforeUnmount(() => {
  clearInterval(interval.value)
})
watch(modelValue, () => {
  if (modelValue.value < 100)
    return false
  modelValue.value = 0
  bufferValue.value = 10
  startBuffer()
})
<\/script>

<template>
  <div class="demo-space-y">
    <VProgressLinear
      v-model="modelValue"
      color="primary"
      :buffer-value="bufferValue"
    />
  </div>
</template>
`},ee={ts:`<template>
  <div class="demo-space-y">
    <VProgressLinear
      model-value="15"
      color="primary"
    />

    <VProgressLinear
      model-value="30"
      color="secondary"
    />

    <VProgressLinear
      model-value="45"
      color="success"
    />
  </div>
</template>
`,js:`<template>
  <div class="demo-space-y">
    <VProgressLinear
      model-value="15"
      color="primary"
    />

    <VProgressLinear
      model-value="30"
      color="secondary"
    />

    <VProgressLinear
      model-value="45"
      color="success"
    />
  </div>
</template>
`},re={ts:`<template>
  <VProgressLinear
    indeterminate
    color="primary"
  />
</template>
`,js:`<template>
  <VProgressLinear
    indeterminate
    color="primary"
  />
</template>
`},oe={ts:`<template>
  <VProgressLinear
    color="primary"
    indeterminate
    reverse
  />
</template>
`,js:`<template>
  <VProgressLinear
    color="primary"
    indeterminate
    reverse
  />
</template>
`},le={ts:`<template>
  <div class="demo-space-y">
    <VProgressLinear
      model-value="78"
      height="8"
      color="primary"
      :rounded="false"
    />

    <VProgressLinear
      model-value="20"
      color="primary"
      height="20"
      :rounded="false"
    />

    <VProgressLinear
      model-value="33"
      height="20"
      color="primary"
      :rounded="false"
    />
  </div>
</template>
`,js:`<template>
  <div class="demo-space-y">
    <VProgressLinear
      model-value="78"
      height="8"
      color="primary"
      :rounded="false"
    />

    <VProgressLinear
      model-value="20"
      color="primary"
      height="20"
      :rounded="false"
    />

    <VProgressLinear
      model-value="33"
      height="20"
      color="primary"
      :rounded="false"
    />
  </div>
</template>
`},ae={ts:`<script setup lang="ts">
const skill = ref(20)
const knowledge = ref(33)
const power = ref(78)
<\/script>

<template>
  <div class="demo-space-y">
    <VProgressLinear
      v-model="power"
      color="primary"
      height="8"
    />

    <VProgressLinear
      v-model="skill"
      color="primary"
      height="20"
    >
      <template #default="{ value }">
        <span>{{ Math.ceil(value) }}%</span>
      </template>
    </VProgressLinear>

    <VProgressLinear
      v-model="knowledge"
      height="20"
      color="primary"
    >
      <span>{{ Math.ceil(knowledge) }}%</span>
    </VProgressLinear>
  </div>
</template>
`,js:`<script setup>
const skill = ref(20)
const knowledge = ref(33)
const power = ref(78)
<\/script>

<template>
  <div class="demo-space-y">
    <VProgressLinear
      v-model="power"
      color="primary"
      height="8"
    />

    <VProgressLinear
      v-model="skill"
      color="primary"
      height="20"
    >
      <template #default="{ value }">
        <span>{{ Math.ceil(value) }}%</span>
      </template>
    </VProgressLinear>

    <VProgressLinear
      v-model="knowledge"
      height="20"
      color="primary"
    >
      <span>{{ Math.ceil(knowledge) }}%</span>
    </VProgressLinear>
  </div>
</template>
`},se={ts:`<template>
  <div class="demo-space-y">
    <VProgressLinear
      color="rgb(var(--v-theme-primary))"
      model-value="75"
      striped
    />

    <VProgressLinear
      color="rgb(var(--v-theme-success))"
      model-value="55"
      striped
    />

    <VProgressLinear
      color="rgb(var(--v-theme-warning))"
      model-value="35"
      striped
    />
  </div>
</template>
`,js:`<template>
  <div class="demo-space-y">
    <VProgressLinear
      color="rgb(var(--v-theme-primary))"
      model-value="75"
      striped
    />

    <VProgressLinear
      color="rgb(var(--v-theme-success))"
      model-value="55"
      striped
    />

    <VProgressLinear
      color="rgb(var(--v-theme-warning))"
      model-value="35"
      striped
    />
  </div>
</template>
`},te=o("p",null,[l("Use the props "),o("code",null,"color"),l(" and "),o("code",null,"background-color"),l(" to set colors.")],-1),ne=o("p",null,[l("The primary value is controlled by "),o("code",null,"v-model"),l(", whereas the buffer is controlled by the "),o("code",null,"buffer-value"),l(" prop.")],-1),de=o("p",null,[l("for continuously animating progress bar,use prop "),o("code",null,"indeterminate"),l(". This indicates continuous process. ")],-1),ce=o("p",null,[l("Use prop "),o("code",null,"reverse"),l(" to animate continuously in reverse direction. The component also has RTL support.")],-1),ie=o("p",null,[l(" The "),o("code",null," rounded "),l("prop is used to apply a border radius to the v-progress-linear component. By default we have set "),o("code",null,"rounded"),l(" prop true. You can disable it by using "),o("code",null,":rounded='false'"),l(". ")],-1),ue=o("p",null,[l("The v-progress-linear component will be responsive to user input when using "),o("code",null,"v-model"),l(". You can use the default slot or bind a local model to display inside of the progress.")],-1),me=o("p",null,[l(" The "),o("code",null,"striped"),l(" prop is used to apply striped background.")],-1),be=y({__name:"progress-linear",setup(t){return(r,c)=>{const i=X,d=M,u=K,n=H,V=q,P=Y,w=R,k=T;return m(),b(D,{class:"match-height"},{default:a(()=>[e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Color",code:ee},{default:a(()=>[te,e(i)]),_:1},8,["code"])]),_:1}),e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Buffering",code:Z},{default:a(()=>[ne,e(u)]),_:1},8,["code"])]),_:1}),e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Indeterminate",code:re},{default:a(()=>[de,e(n)]),_:1},8,["code"])]),_:1}),e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Reversed",code:oe},{default:a(()=>[ce,e(V)]),_:1},8,["code"])]),_:1}),e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Rounded",code:le},{default:a(()=>[ie,e(P)]),_:1},8,["code"])]),_:1}),e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Slots",code:ae},{default:a(()=>[ue,e(w)]),_:1},8,["code"])]),_:1}),e(p,{cols:"12",md:"6"},{default:a(()=>[e(d,{title:"Striped",code:se},{default:a(()=>[me,e(k)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{be as default};
