import{d as b,r as v,Z as z,o as f,f as k,h as s,t as D,j as i,g as e,i as t,p as _,bG as L,P as T,G as O,fd as E,k as Y,V as w,n as m,F as j,b3 as G,b4 as N,a$ as g,fe as Z,dj as S,l as c}from"./main-DEUDBe-H.js";import{V as p}from"./VSlider-BCdmlKFG.js";import{a as u,V as h}from"./VRow-vbgUqnz1.js";import{_ as q}from"./AppTextField.vue_vue_type_script_setup_true_lang-AJ559BoX.js";import{_ as H}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import"./VSliderTrack-BNz8DImA.js";/* empty css              */import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";(function(){try{var V=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},l=new Error().stack;l&&(V._sentryDebugIds=V._sentryDebugIds||{},V._sentryDebugIds[l]="378764f4-f74a-465c-aff0-5f92bf130d24",V._sentryDebugIdIdentifier="sentry-dbid-378764f4-f74a-465c-aff0-5f92bf130d24")}catch{}})();const J=V=>(G("data-v-b105f5d8"),V=V(),N(),V),K={class:"d-flex justify-space-between ma-4"},Q=["textContent"],W=J(()=>s("span",{class:"subheading font-weight-light me-1"},"BPM",-1)),$=40,R=218,X=b({__name:"DemoSliderAppendAndPrepend",setup(V){const l=v(40),a=v(!1),n=z(()=>l.value<100?"primary":l.value<125?"success":l.value<140?"info":l.value<175?"warning":"error"),r=z(()=>`${60/l.value}s`),o=()=>{l.value>$&&(l.value-=1)},d=()=>{l.value<R&&(l.value+=1)};return(x,C)=>(f(),k(j,null,[s("div",K,[s("div",null,[s("span",{class:"text-6xl font-weight-light",textContent:D(i(l))},null,8,Q),W,e(E,null,{default:t(()=>[i(a)?(f(),_(L,{key:0,color:i(n),style:T({animationDuration:i(r)}),class:"mb-1 v-avatar--metronome",size:"12"},null,8,["color","style"])):O("",!0)]),_:1})]),s("div",null,[e(w,{color:i(n),icon:"",elevation:"0",onClick:C[0]||(C[0]=y=>a.value=!i(a))},{default:t(()=>[e(Y,{size:"large",icon:i(a)?"tabler-pause":"tabler-play"},null,8,["icon"])]),_:1},8,["color"])])]),e(p,{modelValue:i(l),"onUpdate:modelValue":C[1]||(C[1]=y=>m(l)?l.value=y:null),color:i(n),step:1,min:$,max:R,"track-color":"secondary"},{prepend:t(()=>[e(w,{size:"small",variant:"text",icon:"tabler-minus",color:i(n),onClick:o},null,8,["color"])]),append:t(()=>[e(w,{size:"small",variant:"text",icon:"tabler-plus",color:i(n),onClick:d},null,8,["color"])]),_:1},8,["modelValue","color"])],64))}}),ee=g(X,[["__scopeId","data-v-b105f5d8"]]),le={class:"d-flex justify-space-between"},te={class:"d-flex justify-space-between"},oe={class:"d-flex justify-space-between"},se=b({__name:"DemoSliderAppendTextField",setup(V){const l=v(161),a=v(105),n=v(225);return(r,o)=>(f(),k(j,null,[e(Z,{style:T({background:`rgb(${i(l)}, ${i(a)}, ${i(n)})`}),height:"150px"},null,8,["style"]),e(h,{class:"mt-5"},{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[s("div",le,[e(p,{modelValue:i(l),"onUpdate:modelValue":o[0]||(o[0]=d=>m(l)?l.value=d:null),max:255,step:1,"prepend-icon":"tabler-letter-r"},null,8,["modelValue"]),e(S,{modelValue:i(l),"onUpdate:modelValue":o[1]||(o[1]=d=>m(l)?l.value=d:null),type:"number",placeholder:"10",max:255,style:{"max-inline-size":"5rem"}},null,8,["modelValue"])])]),_:1}),e(u,{cols:"12"},{default:t(()=>[s("div",te,[e(p,{modelValue:i(a),"onUpdate:modelValue":o[2]||(o[2]=d=>m(a)?a.value=d:null),max:255,step:1,"prepend-icon":"tabler-letter-g"},null,8,["modelValue"]),e(S,{modelValue:i(a),"onUpdate:modelValue":o[3]||(o[3]=d=>m(a)?a.value=d:null),type:"number",placeholder:"20",max:255,style:{"max-inline-size":"5rem"}},null,8,["modelValue"])])]),_:1}),e(u,{cols:"12"},{default:t(()=>[s("div",oe,[e(p,{modelValue:i(n),"onUpdate:modelValue":o[4]||(o[4]=d=>m(n)?n.value=d:null),max:255,step:1,"prepend-icon":"tabler-letter-b"},null,8,["modelValue"]),e(S,{modelValue:i(n),"onUpdate:modelValue":o[5]||(o[5]=d=>m(n)?n.value=d:null),type:"number",placeholder:"30",max:255,style:{"max-inline-size":"5rem"}},null,8,["modelValue"])])]),_:1})]),_:1})],64))}}),ae=b({__name:"DemoSliderVertical",setup(V){const l=v(10);return(a,n)=>(f(),_(p,{modelValue:i(l),"onUpdate:modelValue":n[0]||(n[0]=r=>m(l)?l.value=r:null),direction:"vertical"},null,8,["modelValue"]))}}),ne=s("div",{class:"text-caption"}," Show ticks when using slider ",-1),ie=s("div",{class:"text-caption"}," Always show ticks ",-1),re=s("div",{class:"text-caption"}," Tick size ",-1),de=s("div",{class:"text-caption"}," Tick labels ",-1),ce=b({__name:"DemoSliderTicks",setup(V){const l=v(0),a=v(1),n={0:"Figs",1:"Lemon",2:"Pear",3:"Apple"};return(r,o)=>(f(),_(h,null,{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[ne,e(p,{modelValue:i(l),"onUpdate:modelValue":o[0]||(o[0]=d=>m(l)?l.value=d:null),step:10,"show-ticks":""},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[ie,e(p,{modelValue:i(l),"onUpdate:modelValue":o[1]||(o[1]=d=>m(l)?l.value=d:null),step:10,"show-ticks":"always"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[re,e(p,{modelValue:i(l),"onUpdate:modelValue":o[2]||(o[2]=d=>m(l)?l.value=d:null),step:10,"show-ticks":"always","tick-size":"4"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[de,e(p,{modelValue:i(a),"onUpdate:modelValue":o[3]||(o[3]=d=>m(a)?a.value=d:null),ticks:n,max:3,step:"1","show-ticks":"always","tick-size":"4"},null,8,["modelValue"])]),_:1})]),_:1}))}}),ue=s("div",{class:"text-caption"}," Show thumb when using slider ",-1),me=s("div",{class:"text-caption"}," Always show thumb label ",-1),pe=s("div",{class:"text-caption"}," Custom thumb size ",-1),Ve=s("div",{class:"text-caption"}," Custom thumb label ",-1),ve=b({__name:"DemoSliderThumb",setup(V){const l=["😭","😢","😔","🙁","😐","🙂","😊","😁","😄","😍"],a=v(45);return(n,r)=>(f(),_(h,null,{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[ue,e(p,{modelValue:i(a),"onUpdate:modelValue":r[0]||(r[0]=o=>m(a)?a.value=o:null),"thumb-label":""},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[me,e(p,{modelValue:i(a),"onUpdate:modelValue":r[1]||(r[1]=o=>m(a)?a.value=o:null),"thumb-label":"always"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[pe,e(p,{modelValue:i(a),"onUpdate:modelValue":r[2]||(r[2]=o=>m(a)?a.value=o:null),"thumb-size":30,"thumb-label":"always"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[Ve,e(p,{modelValue:i(a),"onUpdate:modelValue":r[3]||(r[3]=o=>m(a)?a.value=o:null),"thumb-label":"always"},{"thumb-label":t(({modelValue:o})=>[c(D(l[Math.min(Math.floor(o/10),9)]),1)]),_:1},8,["modelValue"])]),_:1})]),_:1}))}}),fe={};function be(V,l){return f(),_(p,{step:10,"show-ticks":"","thumb-size":18,"tick-size":3,"track-size":2})}const _e=g(fe,[["render",be]]),he={class:"d-flex justify-space-between"},xe=b({__name:"DemoSliderMinAndMax",setup(V){const l=v(-50),a=v(90),n=v(40);return(r,o)=>{const d=q;return f(),k("div",he,[e(p,{modelValue:i(n),"onUpdate:modelValue":o[0]||(o[0]=x=>m(n)?n.value=x:null),max:i(a),min:i(l),step:1},null,8,["modelValue","max","min"]),e(d,{modelValue:i(n),"onUpdate:modelValue":o[1]||(o[1]=x=>m(n)?n.value=x:null),type:"number",placeholder:"10",style:{"max-inline-size":"5rem"}},null,8,["modelValue"])])}}}),Ce=b({__name:"DemoSliderValidation",setup(V){const l=v(30),a=[n=>n<=40||"Only 40 in stock"];return(n,r)=>(f(),_(p,{modelValue:i(l),"onUpdate:modelValue":r[0]||(r[0]=o=>m(l)?l.value=o:null),error:i(l)>40,rules:a,step:10,"thumb-label":"always","show-ticks":""},null,8,["modelValue","error"]))}}),ye=b({__name:"DemoSliderStep",setup(V){const l=v(0);return(a,n)=>(f(),_(p,{modelValue:i(l),"onUpdate:modelValue":n[0]||(n[0]=r=>m(l)?l.value=r:null),min:0,max:1,step:.2,"thumb-label":""},null,8,["modelValue"]))}}),we=b({__name:"DemoSliderIcons",setup(V){const l=v(0),a=v(0),n=v(10);return(r,o)=>(f(),_(h,null,{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[e(p,{modelValue:i(l),"onUpdate:modelValue":o[0]||(o[0]=d=>m(l)?l.value=d:null),"prepend-icon":"tabler-volume"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[e(p,{modelValue:i(a),"onUpdate:modelValue":o[1]||(o[1]=d=>m(a)?a.value=d:null),"append-icon":"tabler-alarm"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[e(p,{modelValue:i(n),"onUpdate:modelValue":o[2]||(o[2]=d=>m(n)?n.value=d:null),"append-icon":"tabler-minus","prepend-icon":"tabler-plus"},null,8,["modelValue"])]),_:1})]),_:1}))}}),Se=s("div",{class:"text-caption"}," color ",-1),ke=s("div",{class:"text-caption"}," track-color ",-1),ge=s("div",{class:"text-caption"}," thumb-color ",-1),ze=b({__name:"DemoSliderColors",setup(V){const l=v(25),a=v(75),n=v(50);return(r,o)=>(f(),_(h,null,{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[Se,e(p,{modelValue:i(l),"onUpdate:modelValue":o[0]||(o[0]=d=>m(l)?l.value=d:null),color:"error"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[ke,e(p,{modelValue:i(a),"onUpdate:modelValue":o[1]||(o[1]=d=>m(a)?a.value=d:null),"track-color":"error"},null,8,["modelValue"])]),_:1}),e(u,{cols:"12"},{default:t(()=>[ge,e(p,{modelValue:i(n),"onUpdate:modelValue":o[2]||(o[2]=d=>m(n)?n.value=d:null),"thumb-color":"error","thumb-label":"always"},null,8,["modelValue"])]),_:1})]),_:1}))}}),$e={},Re=s("div",{class:"text-caption"}," Disabled ",-1),De=s("div",{class:"text-caption"}," Readonly ",-1);function Te(V,l){return f(),_(h,null,{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[Re,e(p,{disabled:"",label:"Disabled","model-value":30})]),_:1}),e(u,{cols:"12"},{default:t(()=>[De,e(p,{readonly:"",label:"Readonly","model-value":30})]),_:1})]),_:1})}const je=g($e,[["render",Te]]),Ae=b({__name:"DemoSliderBasic",setup(V){const l=v(30);return(a,n)=>(f(),_(h,null,{default:t(()=>[e(u,{cols:"12"},{default:t(()=>[e(p)]),_:1}),e(u,{cols:"12"},{default:t(()=>[e(p,{modelValue:i(l),"onUpdate:modelValue":n[0]||(n[0]=r=>m(l)?l.value=r:null)},null,8,["modelValue"])]),_:1})]),_:1}))}}),Ue={ts:`<script lang="ts" setup>
const bpm = ref(40)
const min = 40
const max = 218
const isPlaying = ref(false)

const color = computed(() => {
  if (bpm.value < 100)
    return 'primary'
  if (bpm.value < 125)
    return 'success'
  if (bpm.value < 140)
    return 'info'
  if (bpm.value < 175)
    return 'warning'

  return 'error'
})

const animationDuration = computed(() => {
  return \`\${60 / bpm.value}s\`
})

const decrement = () => {
  if (bpm.value > min)
    bpm.value -= 1
}

const increment = () => {
  if (bpm.value < max)
    bpm.value += 1
}
<\/script>

<template>
  <div class="d-flex justify-space-between ma-4">
    <div>
      <span
        class="text-6xl font-weight-light"
        v-text="bpm"
      />
      <span class="subheading font-weight-light me-1">BPM</span>

      <VFadeTransition>
        <VAvatar
          v-if="isPlaying"
          :color="color"
          :style="{
            animationDuration,
          }"
          class="mb-1 v-avatar--metronome"
          size="12"
        />
      </VFadeTransition>
    </div>

    <div>
      <VBtn
        :color="color"
        icon
        elevation="0"
        @click="isPlaying = !isPlaying"
      >
        <VIcon
          size="large"
          :icon="isPlaying ? 'tabler-pause' : 'tabler-play'"
        />
      </VBtn>
    </div>
  </div>

  <VSlider
    v-model="bpm"
    :color="color"
    :step="1"
    :min="min"
    :max="max"
    track-color="secondary"
  >
    <template #prepend>
      <VBtn
        size="small"
        variant="text"
        icon="tabler-minus"
        :color="color"
        @click="decrement"
      />
    </template>

    <template #append>
      <VBtn
        size="small"
        variant="text"
        icon="tabler-plus"
        :color="color"
        @click="increment"
      />
    </template>
  </VSlider>
</template>

<style lang="scss" scoped>
  @keyframes metronome-example {
    from {
      transform: scale(0.5);
    }

    to {
      transform: scale(1);
    }
  }

  .v-avatar--metronome {
    animation-direction: alternate;
    animation-iteration-count: infinite;
    animation-name: metronome-example;
  }
</style>
`,js:`<script setup>
const bpm = ref(40)
const min = 40
const max = 218
const isPlaying = ref(false)

const color = computed(() => {
  if (bpm.value < 100)
    return 'primary'
  if (bpm.value < 125)
    return 'success'
  if (bpm.value < 140)
    return 'info'
  if (bpm.value < 175)
    return 'warning'
  
  return 'error'
})

const animationDuration = computed(() => {
  return \`\${ 60 / bpm.value }s\`
})

const decrement = () => {
  if (bpm.value > min)
    bpm.value -= 1
}

const increment = () => {
  if (bpm.value < max)
    bpm.value += 1
}
<\/script>

<template>
  <div class="d-flex justify-space-between ma-4">
    <div>
      <span
        class="text-6xl font-weight-light"
        v-text="bpm"
      />
      <span class="subheading font-weight-light me-1">BPM</span>

      <VFadeTransition>
        <VAvatar
          v-if="isPlaying"
          :color="color"
          :style="{
            animationDuration,
          }"
          class="mb-1 v-avatar--metronome"
          size="12"
        />
      </VFadeTransition>
    </div>

    <div>
      <VBtn
        :color="color"
        icon
        elevation="0"
        @click="isPlaying = !isPlaying"
      >
        <VIcon
          size="large"
          :icon="isPlaying ? 'tabler-pause' : 'tabler-play'"
        />
      </VBtn>
    </div>
  </div>

  <VSlider
    v-model="bpm"
    :color="color"
    :step="1"
    :min="min"
    :max="max"
    track-color="secondary"
  >
    <template #prepend>
      <VBtn
        size="small"
        variant="text"
        icon="tabler-minus"
        :color="color"
        @click="decrement"
      />
    </template>

    <template #append>
      <VBtn
        size="small"
        variant="text"
        icon="tabler-plus"
        :color="color"
        @click="increment"
      />
    </template>
  </VSlider>
</template>

<style lang="scss" scoped>
  @keyframes metronome-example {
    from {
      transform: scale(0.5);
    }

    to {
      transform: scale(1);
    }
  }

  .v-avatar--metronome {
    animation-direction: alternate;
    animation-iteration-count: infinite;
    animation-name: metronome-example;
  }
</style>
`},Fe={ts:`<script lang="ts" setup>
const redColorValue = ref(161)
const greenColorValue = ref(105)
const blueColorValue = ref(225)
<\/script>

<template>
  <VResponsive
    :style="{ background: \`rgb(\${redColorValue}, \${greenColorValue}, \${blueColorValue})\` }"
    height="150px"
  />

  <VRow class="mt-5">
    <VCol cols="12">
      <!-- R -->
      <div class="d-flex justify-space-between">
        <VSlider
          v-model="redColorValue"
          :max="255"
          :step="1"
          prepend-icon="tabler-letter-r"
        />

        <VTextField
          v-model="redColorValue"
          type="number"
          placeholder="10"
          :max="255"
          style="max-inline-size: 5rem;"
        />
      </div>
    </VCol>

    <VCol cols="12">
      <!-- G -->
      <div class="d-flex justify-space-between">
        <VSlider
          v-model="greenColorValue"
          :max="255"
          :step="1"
          prepend-icon="tabler-letter-g"
        />

        <VTextField
          v-model="greenColorValue"
          type="number"
          placeholder="20"
          :max="255"
          style="max-inline-size: 5rem;"
        />
      </div>
    </VCol>

    <VCol cols="12">
      <!-- B -->
      <div class="d-flex justify-space-between">
        <VSlider
          v-model="blueColorValue"
          :max="255"
          :step="1"
          prepend-icon="tabler-letter-b"
        />
        <VTextField
          v-model="blueColorValue"
          type="number"
          placeholder="30"
          :max="255"
          style="max-inline-size: 5rem;"
        />
      </div>
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const redColorValue = ref(161)
const greenColorValue = ref(105)
const blueColorValue = ref(225)
<\/script>

<template>
  <VResponsive
    :style="{ background: \`rgb(\${redColorValue}, \${greenColorValue}, \${blueColorValue})\` }"
    height="150px"
  />

  <VRow class="mt-5">
    <VCol cols="12">
      <!-- R -->
      <div class="d-flex justify-space-between">
        <VSlider
          v-model="redColorValue"
          :max="255"
          :step="1"
          prepend-icon="tabler-letter-r"
        />

        <VTextField
          v-model="redColorValue"
          type="number"
          placeholder="10"
          :max="255"
          style="max-inline-size: 5rem;"
        />
      </div>
    </VCol>

    <VCol cols="12">
      <!-- G -->
      <div class="d-flex justify-space-between">
        <VSlider
          v-model="greenColorValue"
          :max="255"
          :step="1"
          prepend-icon="tabler-letter-g"
        />

        <VTextField
          v-model="greenColorValue"
          type="number"
          placeholder="20"
          :max="255"
          style="max-inline-size: 5rem;"
        />
      </div>
    </VCol>

    <VCol cols="12">
      <!-- B -->
      <div class="d-flex justify-space-between">
        <VSlider
          v-model="blueColorValue"
          :max="255"
          :step="1"
          prepend-icon="tabler-letter-b"
        />
        <VTextField
          v-model="blueColorValue"
          type="number"
          placeholder="30"
          :max="255"
          style="max-inline-size: 5rem;"
        />
      </div>
    </VCol>
  </VRow>
</template>
`},Be={ts:`<script setup lang="ts">
const sliderValue = ref(30)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <VSlider />
    </VCol>

    <VCol cols="12">
      <VSlider v-model="sliderValue" />
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const sliderValue = ref(30)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <VSlider />
    </VCol>

    <VCol cols="12">
      <VSlider v-model="sliderValue" />
    </VCol>
  </VRow>
</template>
`},Pe={ts:`<script lang="ts" setup>
const sliderColorValue = ref(25)
const sliderTrackColorValue = ref(75)
const sliderThumbColorValue = ref(50)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        color
      </div>
      <VSlider
        v-model="sliderColorValue"
        color="error"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        track-color
      </div>
      <VSlider
        v-model="sliderTrackColorValue"
        track-color="error"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        thumb-color
      </div>
      <VSlider
        v-model="sliderThumbColorValue"
        thumb-color="error"
        thumb-label="always"
      />
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const sliderColorValue = ref(25)
const sliderTrackColorValue = ref(75)
const sliderThumbColorValue = ref(50)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        color
      </div>
      <VSlider
        v-model="sliderColorValue"
        color="error"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        track-color
      </div>
      <VSlider
        v-model="sliderTrackColorValue"
        track-color="error"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        thumb-color
      </div>
      <VSlider
        v-model="sliderThumbColorValue"
        thumb-color="error"
        thumb-label="always"
      />
    </VCol>
  </VRow>
</template>
`},Ie={ts:`<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        Disabled
      </div>
      <VSlider
        disabled
        label="Disabled"
        :model-value="30"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Readonly
      </div>
      <VSlider
        readonly
        label="Readonly"
        :model-value="30"
      />
    </VCol>
  </VRow>
</template>
`,js:`<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        Disabled
      </div>
      <VSlider
        disabled
        label="Disabled"
        :model-value="30"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Readonly
      </div>
      <VSlider
        readonly
        label="Readonly"
        :model-value="30"
      />
    </VCol>
  </VRow>
</template>
`},Me={ts:`<script lang="ts" setup>
const mediaSlider = ref(0)
const alarmSlider = ref(0)
const zoomInOut = ref(10)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <VSlider
        v-model="mediaSlider"
        prepend-icon="tabler-volume"
      />
    </VCol>

    <VCol cols="12">
      <VSlider
        v-model="alarmSlider"
        append-icon="tabler-alarm"
      />
    </VCol>

    <VCol cols="12">
      <VSlider
        v-model="zoomInOut"
        append-icon="tabler-minus"
        prepend-icon="tabler-plus"
      />
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const mediaSlider = ref(0)
const alarmSlider = ref(0)
const zoomInOut = ref(10)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <VSlider
        v-model="mediaSlider"
        prepend-icon="tabler-volume"
      />
    </VCol>

    <VCol cols="12">
      <VSlider
        v-model="alarmSlider"
        append-icon="tabler-alarm"
      />
    </VCol>

    <VCol cols="12">
      <VSlider
        v-model="zoomInOut"
        append-icon="tabler-minus"
        prepend-icon="tabler-plus"
      />
    </VCol>
  </VRow>
</template>
`},Le={ts:`<script lang="ts" setup>
const min = ref(-50)
const max = ref(90)
const slider = ref(40)
<\/script>

<template>
  <div class="d-flex justify-space-between">
    <VSlider
      v-model="slider"
      :max="max"
      :min="min"
      :step="1"
    />

    <AppTextField
      v-model="slider"
      type="number"
      placeholder="10"
      style="max-inline-size: 5rem;"
    />
  </div>
</template>
`,js:`<script setup>
const min = ref(-50)
const max = ref(90)
const slider = ref(40)
<\/script>

<template>
  <div class="d-flex justify-space-between">
    <VSlider
      v-model="slider"
      :max="max"
      :min="min"
      :step="1"
    />

    <AppTextField
      v-model="slider"
      type="number"
      placeholder="10"
      style="max-inline-size: 5rem;"
    />
  </div>
</template>
`},Oe={ts:`<template>
  <VSlider
    :step="10"
    show-ticks
    :thumb-size="18"
    :tick-size="3"
    :track-size="2"
  />
</template>
`,js:`<template>
  <VSlider
    :step="10"
    show-ticks
    :thumb-size="18"
    :tick-size="3"
    :track-size="2"
  />
</template>
`},Ee={ts:`<script lang="ts" setup>
const value = ref(0)
<\/script>

<template>
  <VSlider
    v-model="value"
    :min="0"
    :max="1"
    :step="0.2"
    thumb-label
  />
</template>
`,js:`<script setup>
const value = ref(0)
<\/script>

<template>
  <VSlider
    v-model="value"
    :min="0"
    :max="1"
    :step="0.2"
    thumb-label
  />
</template>
`},Ye={ts:`<script lang="ts" setup>
const satisfactionEmojis = ['😭', '😢', '😔', '🙁', '😐', '🙂', '😊', '😁', '😄', '😍']
const slider = ref(45)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        Show thumb when using slider
      </div>
      <VSlider
        v-model="slider"
        thumb-label
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Always show thumb label
      </div>
      <VSlider
        v-model="slider"
        thumb-label="always"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Custom thumb size
      </div>
      <VSlider
        v-model="slider"
        :thumb-size="30"
        thumb-label="always"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Custom thumb label
      </div>
      <VSlider
        v-model="slider"
        thumb-label="always"
      >
        <template #thumb-label="{ modelValue }">
          {{ satisfactionEmojis[Math.min(Math.floor(modelValue / 10), 9)] }}
        </template>
      </VSlider>
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const satisfactionEmojis = [
  '😭',
  '😢',
  '😔',
  '🙁',
  '😐',
  '🙂',
  '😊',
  '😁',
  '😄',
  '😍',
]

const slider = ref(45)
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        Show thumb when using slider
      </div>
      <VSlider
        v-model="slider"
        thumb-label
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Always show thumb label
      </div>
      <VSlider
        v-model="slider"
        thumb-label="always"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Custom thumb size
      </div>
      <VSlider
        v-model="slider"
        :thumb-size="30"
        thumb-label="always"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Custom thumb label
      </div>
      <VSlider
        v-model="slider"
        thumb-label="always"
      >
        <template #thumb-label="{ modelValue }">
          {{ satisfactionEmojis[Math.min(Math.floor(modelValue / 10), 9)] }}
        </template>
      </VSlider>
    </VCol>
  </VRow>
</template>
`},Ge={ts:`<script lang="ts" setup>
const value = ref(0)
const fruits = ref(1)
const ticksLabels = { 0: 'Figs', 1: 'Lemon', 2: 'Pear', 3: 'Apple' }
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        Show ticks when using slider
      </div>
      <VSlider
        v-model="value"
        :step="10"
        show-ticks
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Always show ticks
      </div>
      <VSlider
        v-model="value"
        :step="10"
        show-ticks="always"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Tick size
      </div>
      <VSlider
        v-model="value"
        :step="10"
        show-ticks="always"
        tick-size="4"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Tick labels
      </div>
      <VSlider
        v-model="fruits"
        :ticks="ticksLabels"
        :max="3"
        step="1"
        show-ticks="always"
        tick-size="4"
      />
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const value = ref(0)
const fruits = ref(1)

const ticksLabels = {
  0: 'Figs',
  1: 'Lemon',
  2: 'Pear',
  3: 'Apple',
}
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">
        Show ticks when using slider
      </div>
      <VSlider
        v-model="value"
        :step="10"
        show-ticks
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Always show ticks
      </div>
      <VSlider
        v-model="value"
        :step="10"
        show-ticks="always"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Tick size
      </div>
      <VSlider
        v-model="value"
        :step="10"
        show-ticks="always"
        tick-size="4"
      />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">
        Tick labels
      </div>
      <VSlider
        v-model="fruits"
        :ticks="ticksLabels"
        :max="3"
        step="1"
        show-ticks="always"
        tick-size="4"
      />
    </VCol>
  </VRow>
</template>
`},Ne={ts:`<script lang="ts" setup>
const value = ref(30)
const rules = [(v: number) => v <= 40 || 'Only 40 in stock']
<\/script>

<template>
  <VSlider
    v-model="value"
    :error="value > 40"
    :rules="rules"
    :step="10"
    thumb-label="always"
    show-ticks
  />
</template>
`,js:`<script setup>
const value = ref(30)
const rules = [v => v <= 40 || 'Only 40 in stock']
<\/script>

<template>
  <VSlider
    v-model="value"
    :error="value > 40"
    :rules="rules"
    :step="10"
    thumb-label="always"
    show-ticks
  />
</template>
`},Ze={ts:`<script lang="ts" setup>
const value = ref(10)
<\/script>

<template>
  <VSlider
    v-model="value"
    direction="vertical"
  />
</template>
`,js:`<script setup>
const value = ref(10)
<\/script>

<template>
  <VSlider
    v-model="value"
    direction="vertical"
  />
</template>
`},qe=s("p",null,[c("The "),s("code",null,"v-slider"),c(" component is a better visualization of the number input.")],-1),He=s("p",null,[c("You cannot interact with "),s("code",null,"disabled"),c(" and "),s("code",null,"readonly"),c(" sliders.")],-1),Je=s("p",null,[c("You can set the colors of the slider using the props "),s("code",null,"color"),c(", "),s("code",null,"track-color"),c(" and "),s("code",null,"thumb-color"),c(".")],-1),Ke=s("p",null,[c("You can add icons to the slider with the "),s("code",null,"append-icon"),c(" and "),s("code",null,"prepend-icon"),c(" props.")],-1),Qe=s("p",null,[c("Using the "),s("code",null,"step"),c(" prop you can control the precision of the slider, and how much it should move each step.")],-1),We=s("p",null,[c("Vuetify includes simple validation through the "),s("code",null,"rules"),c(" prop.")],-1),Xe=s("p",null,[c("You can set "),s("code",null,"min"),c(" and "),s("code",null,"max"),c(" values of sliders.")],-1),el=s("p",null,[c("Use "),s("code",null,"thumb-size"),c(", "),s("code",null,"tick-size"),c(", and "),s("code",null,"track-size"),c(" prop to increase and decrease the size of thumb, tick and track. ")],-1),ll=s("p",null,[c("You can display a thumb label while sliding or always with the "),s("code",null,"thumb-label"),c(" prop.")],-1),tl=s("p",null,"Tick marks represent predetermined values to which the user can move the slider.",-1),ol=s("p",null,[c(" You can use the "),s("code",null,"vertical"),c(" prop to switch sliders to a vertical orientation. ")],-1),sl=s("p",null,[c("Sliders can be combined with other components in its "),s("code",null,"append"),c(" slot, such as "),s("code",null,"v-text-field"),c(", to add additional functionality to the component.")],-1),al=s("p",null,[c("Use slots such as "),s("code",null,"append"),c(" and "),s("code",null,"prepend"),c(" to easily customize the "),s("code",null,"v-slider"),c(" to fit any situation.")],-1),bl=b({__name:"slider",setup(V){return(l,a)=>{const n=Ae,r=H,o=je,d=ze,x=we,C=ye,y=Ce,A=xe,U=_e,F=ve,B=ce,P=ae,I=se,M=ee;return f(),_(h,{class:"match-height"},{default:t(()=>[e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Basic",code:Be},{default:t(()=>[qe,e(n)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Disabled and Readonly",code:Ie},{default:t(()=>[He,e(o)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Colors",code:Pe},{default:t(()=>[Je,e(d)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Icons",code:Me},{default:t(()=>[Ke,e(x)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Step",code:Ee},{default:t(()=>[Qe,e(C)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Validation",code:Ne},{default:t(()=>[We,e(y)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Min and Max",code:Le},{default:t(()=>[Xe,e(A)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Size",code:Oe},{default:t(()=>[el,e(U)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Thumb",code:Ye},{default:t(()=>[ll,e(F)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Ticks",code:Ge},{default:t(()=>[tl,e(B)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Vertical",code:Ze},{default:t(()=>[ol,e(P)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Append text field",code:Fe},{default:t(()=>[sl,e(I)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:t(()=>[e(r,{title:"Append and prepend",code:Ue},{default:t(()=>[al,e(M)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{bl as default};
