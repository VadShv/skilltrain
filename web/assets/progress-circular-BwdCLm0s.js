import{a$ as g,o as d,f as p,g as e,c3 as r,d as V,r as v,N as y,bz as h,i as a,l as o,t as u,j as c,p as w,h as l}from"./main-DEUDBe-H.js";import{_ as z}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import{a as m,V as x}from"./VRow-vbgUqnz1.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";/* empty css              */(function(){try{var t=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},i=new Error().stack;i&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[i]="6f1a9998-3d8a-4cbf-8d4e-1bd2318defca",t._sentryDebugIdIdentifier="sentry-dbid-6f1a9998-3d8a-4cbf-8d4e-1bd2318defca")}catch{}})();const b={},I={class:"demo-space-x"};function $(t,i){return d(),p("div",I,[e(r,{size:30,width:"3",color:"primary",indeterminate:""}),e(r,{size:40,color:"primary",indeterminate:""}),e(r,{size:50,color:"primary",indeterminate:""}),e(r,{size:60,color:"primary",indeterminate:""})])}const D=g(b,[["render",$]]),B={class:"demo-space-x"},j=V({__name:"DemoProgressCircularRotate",setup(t){const i=v(),s=v(0);return y(()=>{i.value=setInterval(()=>{if(s.value===100)return s.value=0;s.value+=10},1e3)}),h(()=>{clearInterval(i.value)}),(_,n)=>(d(),p("div",B,[e(r,{rotate:360,size:70,width:6,"model-value":c(s),color:"primary"},{default:a(()=>[o(u(c(s)),1)]),_:1},8,["model-value"]),e(r,{rotate:90,size:70,width:6,"model-value":c(s),color:"primary"},{default:a(()=>[o(u(c(s)),1)]),_:1},8,["model-value"]),e(r,{rotate:170,size:70,width:6,"model-value":c(s),color:"primary"},{default:a(()=>[o(u(c(s)),1)]),_:1},8,["model-value"]),e(r,{rotate:-90,size:70,width:6,"model-value":c(s),color:"primary"},{default:a(()=>[o(u(c(s)),1)]),_:1},8,["model-value"])]))}}),k={},N={class:"demo-space-x"};function R(t,i){return d(),p("div",N,[e(r,{indeterminate:"",color:"primary"}),e(r,{indeterminate:"",color:"secondary"}),e(r,{indeterminate:"",color:"success"}),e(r,{indeterminate:"",color:"info"}),e(r,{indeterminate:"",color:"warning"}),e(r,{indeterminate:"",color:"error"})])}const U=g(k,[["render",R]]),M={},S={class:"demo-space-x"};function T(t,i){return d(),p("div",S,[e(r,{"model-value":"50",color:"primary"}),e(r,{"model-value":"50",color:"secondary"}),e(r,{"model-value":"50",color:"success"}),e(r,{"model-value":"50",color:"info"}),e(r,{"model-value":"50",color:"warning"}),e(r,{"model-value":"50",color:"error"})])}const A=g(M,[["render",T]]),E={ts:`<template>
  <div class="demo-space-x">
    <VProgressCircular
      model-value="50"
      color="primary"
    />

    <VProgressCircular
      model-value="50"
      color="secondary"
    />

    <VProgressCircular
      model-value="50"
      color="success"
    />

    <VProgressCircular
      model-value="50"
      color="info"
    />

    <VProgressCircular
      model-value="50"
      color="warning"
    />

    <VProgressCircular
      model-value="50"
      color="error"
    />
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VProgressCircular
      model-value="50"
      color="primary"
    />

    <VProgressCircular
      model-value="50"
      color="secondary"
    />

    <VProgressCircular
      model-value="50"
      color="success"
    />

    <VProgressCircular
      model-value="50"
      color="info"
    />

    <VProgressCircular
      model-value="50"
      color="warning"
    />

    <VProgressCircular
      model-value="50"
      color="error"
    />
  </div>
</template>
`},q={ts:`<template>
  <div class="demo-space-x">
    <VProgressCircular
      indeterminate
      color="primary"
    />

    <VProgressCircular
      indeterminate
      color="secondary"
    />

    <VProgressCircular
      indeterminate
      color="success"
    />

    <VProgressCircular
      indeterminate
      color="info"
    />

    <VProgressCircular
      indeterminate
      color="warning"
    />

    <VProgressCircular
      indeterminate
      color="error"
    />
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VProgressCircular
      indeterminate
      color="primary"
    />

    <VProgressCircular
      indeterminate
      color="secondary"
    />

    <VProgressCircular
      indeterminate
      color="success"
    />

    <VProgressCircular
      indeterminate
      color="info"
    />

    <VProgressCircular
      indeterminate
      color="warning"
    />

    <VProgressCircular
      indeterminate
      color="error"
    />
  </div>
</template>
`},F={ts:`<script setup lang="ts">
const interval = ref()
const progressValue = ref(0)

onMounted(() => {
  interval.value = setInterval(() => {
    if (progressValue.value === 100)
      return progressValue.value = 0
    progressValue.value += 10
  }, 1000)
})

onBeforeUnmount(() => {
  clearInterval(interval.value)
})
<\/script>

<template>
  <div class="demo-space-x">
    <VProgressCircular
      :rotate="360"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>

    <VProgressCircular
      :rotate="90"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>

    <VProgressCircular
      :rotate="170"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>

    <VProgressCircular
      :rotate="-90"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>
  </div>
</template>
`,js:`<script setup>
const interval = ref()
const progressValue = ref(0)

onMounted(() => {
  interval.value = setInterval(() => {
    if (progressValue.value === 100)
      return progressValue.value = 0
    progressValue.value += 10
  }, 1000)
})
onBeforeUnmount(() => {
  clearInterval(interval.value)
})
<\/script>

<template>
  <div class="demo-space-x">
    <VProgressCircular
      :rotate="360"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>

    <VProgressCircular
      :rotate="90"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>

    <VProgressCircular
      :rotate="170"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>

    <VProgressCircular
      :rotate="-90"
      :size="70"
      :width="6"
      :model-value="progressValue"
      color="primary"
    >
      {{ progressValue }}
    </VProgressCircular>
  </div>
</template>
`},G={ts:`<template>
  <div class="demo-space-x">
    <VProgressCircular
      :size="30"
      width="3"
      color="primary"
      indeterminate
    />

    <VProgressCircular
      :size="40"
      color="primary"
      indeterminate
    />

    <VProgressCircular
      :size="50"
      color="primary"
      indeterminate
    />

    <VProgressCircular
      :size="60"
      color="primary"
      indeterminate
    />
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VProgressCircular
      :size="30"
      width="3"
      color="primary"
      indeterminate
    />

    <VProgressCircular
      :size="40"
      color="primary"
      indeterminate
    />

    <VProgressCircular
      :size="50"
      color="primary"
      indeterminate
    />

    <VProgressCircular
      :size="60"
      color="primary"
      indeterminate
    />
  </div>
</template>
`},H=l("p",null,[o("Alternate colors can be applied to "),l("code",null,"v-progress-circular"),o(" using the "),l("code",null,"color"),o(" prop.")],-1),J=l("p",null,[o("Using the "),l("code",null,"indeterminate"),o(" prop, a "),l("code",null,"v-progress-circular"),o(" continues to animate indefinitely.")],-1),K=l("p",null,[o("The "),l("code",null,"rotate"),o(" prop gives you the ability to customize the "),l("code",null,"v-progress-circular"),o("'s origin.")],-1),L=l("p",null,[o("The "),l("code",null,"size"),o(" and "),l("code",null,"width"),o(" props allow you to easily alter the size and width of the "),l("code",null,"v-progress-circular"),o(" component.")],-1),oe=V({__name:"progress-circular",setup(t){return(i,s)=>{const _=A,n=z,f=U,C=j,P=D;return d(),w(x,{class:"match-height"},{default:a(()=>[e(m,{cols:"12",md:"6"},{default:a(()=>[e(n,{title:"color",code:E},{default:a(()=>[H,e(_)]),_:1},8,["code"])]),_:1}),e(m,{cols:"12",md:"6"},{default:a(()=>[e(n,{title:"Indeterminate",code:q},{default:a(()=>[J,e(f)]),_:1},8,["code"])]),_:1}),e(m,{cols:"12",md:"6"},{default:a(()=>[e(n,{title:"Rotate",code:F},{default:a(()=>[K,e(C)]),_:1},8,["code"])]),_:1}),e(m,{cols:"12",md:"6"},{default:a(()=>[e(n,{title:"Size",code:G},{default:a(()=>[L,e(P)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{oe as default};
