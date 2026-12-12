import{d as v,r as f,o as d,p as g,i as o,g as t,k as I,C as U,j as c,n as u,a$ as V,f as h,h as l,t as j,F as y,s as k,l as s}from"./main-DEUDBe-H.js";import{V as r}from"./VRating-XCfsK2IP.js";import{V as S}from"./VSlider-BCdmlKFG.js";import{_ as F}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import{a as p,V as B}from"./VRow-vbgUqnz1.js";import"./VSliderTrack-BNz8DImA.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";/* empty css              */(function(){try{var i=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},e=new Error().stack;e&&(i._sentryDebugIds=i._sentryDebugIds||{},i._sentryDebugIds[e]="046679b4-1277-4720-a769-974b6ac19591",i._sentryDebugIdIdentifier="sentry-dbid-046679b4-1277-4720-a769-974b6ac19591")}catch{}})();const T=v({__name:"DemoRatingItemSlot",setup(i){const e=f(4.5);return(m,a)=>(d(),g(r,{modelValue:c(e),"onUpdate:modelValue":a[0]||(a[0]=n=>u(e)?e.value=n:null)},{item:o(n=>[t(I,U(n,{size:25,color:n.isFilled?"success":"secondary",class:"me-3",icon:n.isFilled?"tabler-mood-smile-beam":"tabler-mood-sad"}),null,16,["color","icon"])]),_:1},8,["modelValue"]))}}),L=v({__name:"DemoRatingIncremented",setup(i){const e=f(4.5);return(m,a)=>(d(),g(r,{modelValue:c(e),"onUpdate:modelValue":a[0]||(a[0]=n=>u(e)?e.value=n:null),"half-increments":"",hover:""},null,8,["modelValue"]))}}),M={};function N(i,e){return d(),g(r,{hover:""})}const E=V(M,[["render",N]]),H={};function P(i,e){return d(),g(r,{readonly:"","model-value":4})}const A=V(H,[["render",P]]),q={};function G(i,e){return d(),g(r,{clearable:""})}const J=V(q,[["render",G]]),K=l("div",{class:"text-caption"}," Custom length ",-1),O={class:"font-weight-medium mb-0"},Q=v({__name:"DemoRatingLength",setup(i){const e=f(5),m=f(2);return(a,n)=>(d(),h(y,null,[K,t(S,{modelValue:c(e),"onUpdate:modelValue":n[0]||(n[0]=_=>u(e)?e.value=_:null),min:1,max:7},null,8,["modelValue"]),t(r,{modelValue:c(m),"onUpdate:modelValue":n[1]||(n[1]=_=>u(m)?m.value=_:null),length:c(e)},null,8,["modelValue","length"]),l("p",O," Model: "+j(c(m)),1)],64))}}),W={class:"d-flex flex-column"},X=v({__name:"DemoRatingSize",setup(i){const e=f(4);return(m,a)=>(d(),h("div",W,[t(r,{modelValue:c(e),"onUpdate:modelValue":a[0]||(a[0]=n=>u(e)?e.value=n:null),size:"x-small"},null,8,["modelValue"]),t(r,{modelValue:c(e),"onUpdate:modelValue":a[1]||(a[1]=n=>u(e)?e.value=n:null),size:"small"},null,8,["modelValue"]),t(r,{modelValue:c(e),"onUpdate:modelValue":a[2]||(a[2]=n=>u(e)?e.value=n:null)},null,8,["modelValue"]),t(r,{modelValue:c(e),"onUpdate:modelValue":a[3]||(a[3]=n=>u(e)?e.value=n:null),size:"large"},null,8,["modelValue"]),t(r,{modelValue:c(e),"onUpdate:modelValue":a[4]||(a[4]=n=>u(e)?e.value=n:null),size:"x-large"},null,8,["modelValue"])]))}}),Y={class:"d-flex flex-column"},Z=v({__name:"DemoRatingColors",setup(i){const e=f(4),m=["primary","secondary","success","info","warning","error"];return(a,n)=>(d(),h("div",Y,[(d(),h(y,null,k(m,_=>t(r,{key:_,modelValue:c(e),"onUpdate:modelValue":n[0]||(n[0]=R=>u(e)?e.value=R:null),color:_},null,8,["modelValue","color"])),64))]))}}),ee={};function te(i,e){return d(),g(r,{density:"compact"})}const ne=V(ee,[["render",te]]),oe={};function le(i,e){return d(),g(r)}const ae=V(oe,[["render",le]]),se={ts:`<template>
  <VRating />
</template>
`,js:`<template>
  <VRating />
</template>
`},ie={ts:`<template>
  <VRating clearable />
</template>
`,js:`<template>
  <VRating clearable />
</template>
`},re={ts:`<script lang="ts" setup>
const rating = ref(4)
const ratingColors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
<\/script>

<template>
  <div class="d-flex flex-column">
    <VRating
      v-for="color in ratingColors"
      :key="color"
      v-model="rating"
      :color="color"
    />
  </div>
</template>
`,js:`<script setup>
const rating = ref(4)

const ratingColors = [
  'primary',
  'secondary',
  'success',
  'info',
  'warning',
  'error',
]
<\/script>

<template>
  <div class="d-flex flex-column">
    <VRating
      v-for="color in ratingColors"
      :key="color"
      v-model="rating"
      :color="color"
    />
  </div>
</template>
`},ce={ts:`<template>
  <VRating density="compact" />
</template>
`,js:`<template>
  <VRating density="compact" />
</template>
`},de={ts:`<template>
  <VRating hover />
</template>
`,js:`<template>
  <VRating hover />
</template>
`},me={ts:`<script lang="ts" setup>
const rating = ref(4.5)
<\/script>

<template>
  <VRating
    v-model="rating"
    half-increments
    hover
  />
</template>
`,js:`<script setup>
const rating = ref(4.5)
<\/script>

<template>
  <VRating
    v-model="rating"
    half-increments
    hover
  />
</template>
`},pe={ts:`<script lang="ts" setup>
const rating = ref(4.5)
<\/script>

<template>
  <VRating v-model="rating">
    <template #item="props">
      <VIcon
        v-bind="props"
        :size="25"
        :color="props.isFilled ? 'success' : 'secondary'"
        class="me-3"
        :icon="props.isFilled ? 'tabler-mood-smile-beam' : 'tabler-mood-sad'"
      />
    </template>
  </VRating>
</template>
`,js:`<script setup>
const rating = ref(4.5)
<\/script>

<template>
  <VRating v-model="rating">
    <template #item="props">
      <VIcon
        v-bind="props"
        :size="25"
        :color="props.isFilled ? 'success' : 'secondary'"
        class="me-3"
        :icon="props.isFilled ? 'tabler-mood-smile-beam' : 'tabler-mood-sad'"
      />
    </template>
  </VRating>
</template>
`},ue={ts:`<script lang="ts" setup>
const length = ref(5)
const rating = ref(2)
<\/script>

<template>
  <div class="text-caption">
    Custom length
  </div>

  <VSlider
    v-model="length"
    :min="1"
    :max="7"
  />

  <VRating
    v-model="rating"
    :length="length"
  />
  <p class="font-weight-medium mb-0">
    Model: {{ rating }}
  </p>
</template>
`,js:`<script setup>
const length = ref(5)
const rating = ref(2)
<\/script>

<template>
  <div class="text-caption">
    Custom length
  </div>

  <VSlider
    v-model="length"
    :min="1"
    :max="7"
  />

  <VRating
    v-model="rating"
    :length="length"
  />
  <p class="font-weight-medium mb-0">
    Model: {{ rating }}
  </p>
</template>
`},_e={ts:`<template>
  <VRating
    readonly
    :model-value="4"
  />
</template>
`,js:`<template>
  <VRating
    readonly
    :model-value="4"
  />
</template>
`},ge={ts:`<script lang="ts" setup>
const rating = ref(4)
<\/script>

<template>
  <div class="d-flex flex-column">
    <VRating
      v-model="rating"
      size="x-small"
    />

    <VRating
      v-model="rating"
      size="small"
    />

    <VRating v-model="rating" />

    <VRating
      v-model="rating"
      size="large"
    />

    <VRating
      v-model="rating"
      size="x-large"
    />
  </div>
</template>
`,js:`<script setup>
const rating = ref(4)
<\/script>

<template>
  <div class="d-flex flex-column">
    <VRating
      v-model="rating"
      size="x-small"
    />

    <VRating
      v-model="rating"
      size="small"
    />

    <VRating v-model="rating" />

    <VRating
      v-model="rating"
      size="large"
    />

    <VRating
      v-model="rating"
      size="x-large"
    />
  </div>
</template>
`},fe=l("p",null,[s("The "),l("code",null,"v-rating"),s(" component provides a simple interface for gathering user feedback.")],-1),ve=l("p",null,[s("Control the space occupied by "),l("code",null,"v-rating"),s(" items using the "),l("code",null,"density"),s(" prop.")],-1),Ve=l("p",null,[s("The "),l("code",null,"v-rating"),s(" component can be colored as you want, you can set both selected and not selected colors.")],-1),he=l("p",null,[s("Utilize the same sizing classes available in "),l("code",null,"v-icon"),s(" or provide your own with the "),l("code",null,"size"),s(" prop.")],-1),Re=l("p",null,[s("Change the number of items by modifying the the "),l("code",null,"length"),s(" prop.")],-1),ye=l("p",null,[s("Use "),l("code",null,"clearable"),s(" prop to allows for the component to be cleared. Triggers when the icon containing the current value is clicked.")],-1),be=l("p",null,[s("For ratings that are not meant to be changed you can use "),l("code",null,"readonly"),s(" prop.")],-1),xe=l("p",null,"Provides visual feedback when hovering over icons",-1),we=l("p",null,[s("The "),l("code",null,"half-increments"),s(" prop increases the granularity of the ratings, allow for .5 values as well.")],-1),ze=l("p",null,"Slots enable advanced customization possibilities and provide you with more freedom in how you display the rating.",-1),Le=v({__name:"rating",setup(i){return(e,m)=>{const a=ae,n=F,_=ne,R=Z,b=X,x=Q,w=J,z=A,D=E,C=L,$=T;return d(),g(B,{class:"match-height"},{default:o(()=>[t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Basic",code:se},{default:o(()=>[fe,t(a)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Density",code:ce},{default:o(()=>[ve,t(_)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Colors",code:re},{default:o(()=>[Ve,t(R)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Size",code:ge},{default:o(()=>[he,t(b)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Length",code:ue},{default:o(()=>[Re,t(x)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Clearable",code:ie},{default:o(()=>[ye,t(w)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Readonly",code:_e},{default:o(()=>[be,t(z)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Hover",code:de},{default:o(()=>[xe,t(D)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Incremented",code:me},{default:o(()=>[we,t(C)]),_:1},8,["code"])]),_:1}),t(p,{cols:"12",md:"6"},{default:o(()=>[t(n,{title:"Item slot",code:pe},{default:o(()=>[ze,t($)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{Le as default};
