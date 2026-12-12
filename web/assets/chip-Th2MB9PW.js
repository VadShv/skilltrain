import{d as x,r as h,o as c,p as V,i,g as e,aE as l,dl as w,dm as W,l as a,aU as z,aV as L,V as A,k as f,bl as M,dL as T,j as r,n as k,aT as J,a$ as y,f as _,bG as I,h as t,G as g}from"./main-DEUDBe-H.js";import{V as j}from"./VListItemAction-Bm3pRN22.js";import{_ as N}from"./AppCombobox.vue_vue_type_script_setup_true_lang-Dn5kBCKr.js";import{a as B}from"./avatar-1-uHiVvSK-.js";import{b as R,a as U}from"./avatar-3-DxNjaNHd.js";import{a as F}from"./avatar-4-B1dJHm9F.js";import{_ as Y}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import{a as u,V as G}from"./VRow-vbgUqnz1.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";/* empty css              */(function(){try{var p=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},s=new Error().stack;s&&(p._sentryDebugIds=p._sentryDebugIds||{},p._sentryDebugIds[s]="ac1abf59-90fb-4c7a-b60f-9c5ec8465d61",p._sentryDebugIdIdentifier="sentry-dbid-ac1abf59-90fb-4c7a-b60f-9c5ec8465d61")}catch{}})();const O=x({__name:"DemoChipExpandable",setup(p){const s=h(!1);return(m,d)=>(c(),V(J,{modelValue:r(s),"onUpdate:modelValue":d[1]||(d[1]=o=>k(s)?s.value=o:null),transition:"scale-transition"},{activator:i(({props:o})=>[e(l,w(W(o)),{default:i(()=>[a(" VueJS ")]),_:2},1040)]),default:i(()=>[e(z,null,{default:i(()=>[e(L,null,{append:i(()=>[e(j,{class:"ms-3"},{default:i(()=>[e(A,{icon:"",variant:"text",size:"x-small",color:"default",onClick:d[0]||(d[0]=o=>s.value=!1)},{default:i(()=>[e(f,{size:"20",icon:"tabler-x"})]),_:1})]),_:1})]),default:i(()=>[e(M,{class:"mb-2"},{default:i(()=>[a(" VueJS ")]),_:1}),e(T,null,{default:i(()=>[a("The Progressive JavaScript Framework")]),_:1})]),_:1})]),_:1})]),_:1},8,["modelValue"]))}}),q=x({__name:"DemoChipInSelects",setup(p){const s=h(["Programming","Playing games","Sleeping"]),m=h(["Streaming","Eating","Programming","Playing games","Sleeping"]);return(d,o)=>{const v=N;return c(),V(v,{modelValue:r(s),"onUpdate:modelValue":o[0]||(o[0]=b=>k(s)?s.value=b:null),chips:"",clearable:"",multiple:"","closable-chips":"","clear-icon":"tabler-circle-x",items:r(m),label:"Your favorite hobbies","prepend-icon":"tabler-filter"},null,8,["modelValue","items"])}}}),H={},K={class:"demo-space-x"};function Q(p,s){return c(),_("div",K,[e(l,{size:"x-small"},{default:i(()=>[a(" x-small chip ")]),_:1}),e(l,{size:"small"},{default:i(()=>[a(" small chip ")]),_:1}),e(l,{size:"default"},{default:i(()=>[a(" Default ")]),_:1}),e(l,{size:"large"},{default:i(()=>[a(" large chip ")]),_:1}),e(l,{size:"x-large"},{default:i(()=>[a(" x-large chip ")]),_:1})])}const X=y(H,[["render",Q]]),Z={class:"demo-space-x"},ee=t("span",null,"John Doe",-1),ie=t("span",null,"Darcy Nooser",-1),ae=t("span",null,"Felicia Risker",-1),le=t("span",null,"Minnie Mostly",-1),te=x({__name:"DemoChipWithAvatar",setup(p){return(s,m)=>(c(),_("div",Z,[e(l,null,{default:i(()=>[e(I,{start:"",image:r(B)},null,8,["image"]),ee]),_:1}),e(l,null,{default:i(()=>[e(I,{start:"",image:r(R)},null,8,["image"]),ie]),_:1}),e(l,{pill:"",label:!1,"prepend-avatar":r(U)},{default:i(()=>[ae]),_:1},8,["prepend-avatar"]),e(l,{pill:"",label:!1},{default:i(()=>[e(I,{start:"",image:r(F)},null,8,["image"]),le]),_:1})]))}}),se={},oe={class:"demo-space-x"};function re(p,s){return c(),_("div",oe,[e(l,null,{default:i(()=>[e(f,{start:"",icon:"tabler-user"}),a(" Account ")]),_:1}),e(l,{color:"primary"},{default:i(()=>[e(f,{start:"",icon:"tabler-star"}),a(" Premium ")]),_:1}),e(l,{color:"secondary"},{default:i(()=>[e(f,{start:"",icon:"tabler-cake"}),a(" 1 Year ")]),_:1}),e(l,{color:"success"},{default:i(()=>[e(f,{start:"",icon:"tabler-bell"}),a(" Notification ")]),_:1}),e(l,{color:"info"},{default:i(()=>[e(f,{start:"",icon:"tabler-messages"}),a(" Message ")]),_:1}),e(l,{color:"warning"},{default:i(()=>[e(f,{start:"",icon:"tabler-alert-triangle"}),a(" Warning ")]),_:1}),e(l,{color:"error"},{default:i(()=>[e(f,{start:"",icon:"tabler-alert-circle"}),a(" Error ")]),_:1})])}const ce=y(se,[["render",re]]),ne={class:"demo-space-x"},pe=x({__name:"DemoChipClosable",setup(p){const s=h(!0),m=h(!0),d=h(!0),o=h(!0),v=h(!0),b=h(!0),S=h(!0);return(D,n)=>(c(),_("div",ne,[r(s)?(c(),V(l,{key:0,closable:"","onClick:close":n[0]||(n[0]=C=>s.value=!r(s))},{default:i(()=>[a(" Default ")]),_:1})):g("",!0),r(m)?(c(),V(l,{key:1,closable:"",color:"primary","onClick:close":n[1]||(n[1]=C=>m.value=!r(m))},{default:i(()=>[a(" Primary ")]),_:1})):g("",!0),r(d)?(c(),V(l,{key:2,closable:"",color:"secondary","onClick:close":n[2]||(n[2]=C=>d.value=!r(d))},{default:i(()=>[a(" Secondary ")]),_:1})):g("",!0),r(o)?(c(),V(l,{key:3,closable:"",color:"success","onClick:close":n[3]||(n[3]=C=>o.value=!r(o))},{default:i(()=>[a(" Success ")]),_:1})):g("",!0),r(v)?(c(),V(l,{key:4,closable:"",color:"info","onClick:close":n[4]||(n[4]=C=>v.value=!r(v))},{default:i(()=>[a(" Info ")]),_:1})):g("",!0),r(b)?(c(),V(l,{key:5,closable:"",color:"warning","onClick:close":n[5]||(n[5]=C=>b.value=!r(b))},{default:i(()=>[a(" Warning ")]),_:1})):g("",!0),r(S)?(c(),V(l,{key:6,closable:"",color:"error","onClick:close":n[6]||(n[6]=C=>S.value=!r(S))},{default:i(()=>[a(" Error ")]),_:1})):g("",!0)]))}}),de={},ue={class:"demo-space-x"};function he(p,s){return c(),_("div",ue,[e(l,{label:!1},{default:i(()=>[a(" Default ")]),_:1}),e(l,{label:!1,color:"primary"},{default:i(()=>[a(" Primary ")]),_:1}),e(l,{label:!1,color:"secondary"},{default:i(()=>[a(" Secondary ")]),_:1}),e(l,{label:!1,color:"success"},{default:i(()=>[a(" Success ")]),_:1}),e(l,{label:!1,color:"info"},{default:i(()=>[a(" Info ")]),_:1}),e(l,{label:!1,color:"warning"},{default:i(()=>[a(" Warning ")]),_:1}),e(l,{label:!1,color:"error"},{default:i(()=>[a(" Error ")]),_:1})])}const Ve=y(de,[["render",he]]),me={},Ce={class:"demo-space-x"};function fe(p,s){return c(),_("div",Ce,[e(l,{variant:"outlined"},{default:i(()=>[a(" Default ")]),_:1}),e(l,{color:"primary",variant:"outlined"},{default:i(()=>[a(" Primary ")]),_:1}),e(l,{color:"secondary",variant:"outlined"},{default:i(()=>[a(" Secondary ")]),_:1}),e(l,{color:"success",variant:"outlined"},{default:i(()=>[a(" Success ")]),_:1}),e(l,{color:"info",variant:"outlined"},{default:i(()=>[a(" Info ")]),_:1}),e(l,{color:"warning",variant:"outlined"},{default:i(()=>[a(" Warning ")]),_:1}),e(l,{color:"error",variant:"outlined"},{default:i(()=>[a(" Error ")]),_:1})])}const _e=y(me,[["render",fe]]),ve={},be={class:"demo-space-x"};function ge(p,s){return c(),_("div",be,[e(l,{variant:"elevated"},{default:i(()=>[a(" Default ")]),_:1}),e(l,{color:"primary",variant:"elevated"},{default:i(()=>[a(" Primary ")]),_:1}),e(l,{color:"secondary",variant:"elevated"},{default:i(()=>[a(" Secondary ")]),_:1}),e(l,{color:"success",variant:"elevated"},{default:i(()=>[a(" Success ")]),_:1}),e(l,{color:"info",variant:"elevated"},{default:i(()=>[a(" Info ")]),_:1}),e(l,{color:"warning",variant:"elevated"},{default:i(()=>[a(" Warning ")]),_:1}),e(l,{color:"error",variant:"elevated"},{default:i(()=>[a(" Error ")]),_:1})])}const ye=y(ve,[["render",ge]]),Se={},xe={class:"demo-space-x"};function Ie(p,s){return c(),_("div",xe,[e(l,null,{default:i(()=>[a(" Default ")]),_:1}),e(l,{color:"primary"},{default:i(()=>[a(" Primary ")]),_:1}),e(l,{color:"secondary"},{default:i(()=>[a(" Secondary ")]),_:1}),e(l,{color:"success"},{default:i(()=>[a(" Success ")]),_:1}),e(l,{color:"info"},{default:i(()=>[a(" Info ")]),_:1}),e(l,{color:"warning"},{default:i(()=>[a(" Warning ")]),_:1}),e(l,{color:"error"},{default:i(()=>[a(" Error ")]),_:1})])}const De=y(Se,[["render",Ie]]),ke={ts:`<script lang="ts" setup>
const isDefaultChipVisible = ref(true)
const isPrimaryChipVisible = ref(true)
const isSecondaryChipVisible = ref(true)
const isSuccessChipVisible = ref(true)
const isInfoChipVisible = ref(true)
const isWarningChipVisible = ref(true)
const isErrorChipVisible = ref(true)
<\/script>

<template>
  <div class="demo-space-x">
    <VChip
      v-if="isDefaultChipVisible"
      closable
      @click:close="isDefaultChipVisible = !isDefaultChipVisible"
    >
      Default
    </VChip>

    <VChip
      v-if="isPrimaryChipVisible"
      closable
      color="primary"
      @click:close="isPrimaryChipVisible = !isPrimaryChipVisible"
    >
      Primary
    </VChip>

    <VChip
      v-if="isSecondaryChipVisible"
      closable
      color="secondary"
      @click:close="isSecondaryChipVisible = !isSecondaryChipVisible"
    >
      Secondary
    </VChip>

    <VChip
      v-if="isSuccessChipVisible"
      closable
      color="success"
      @click:close="isSuccessChipVisible = !isSuccessChipVisible"
    >
      Success
    </VChip>

    <VChip
      v-if="isInfoChipVisible"
      closable
      color="info"
      @click:close="isInfoChipVisible = !isInfoChipVisible"
    >
      Info
    </VChip>

    <VChip
      v-if="isWarningChipVisible"
      closable
      color="warning"
      @click:close="isWarningChipVisible = !isWarningChipVisible"
    >
      Warning
    </VChip>

    <VChip
      v-if="isErrorChipVisible"
      closable
      color="error"
      @click:close="isErrorChipVisible = !isErrorChipVisible"
    >
      Error
    </VChip>
  </div>
</template>
`,js:`<script setup>
const isDefaultChipVisible = ref(true)
const isPrimaryChipVisible = ref(true)
const isSecondaryChipVisible = ref(true)
const isSuccessChipVisible = ref(true)
const isInfoChipVisible = ref(true)
const isWarningChipVisible = ref(true)
const isErrorChipVisible = ref(true)
<\/script>

<template>
  <div class="demo-space-x">
    <VChip
      v-if="isDefaultChipVisible"
      closable
      @click:close="isDefaultChipVisible = !isDefaultChipVisible"
    >
      Default
    </VChip>

    <VChip
      v-if="isPrimaryChipVisible"
      closable
      color="primary"
      @click:close="isPrimaryChipVisible = !isPrimaryChipVisible"
    >
      Primary
    </VChip>

    <VChip
      v-if="isSecondaryChipVisible"
      closable
      color="secondary"
      @click:close="isSecondaryChipVisible = !isSecondaryChipVisible"
    >
      Secondary
    </VChip>

    <VChip
      v-if="isSuccessChipVisible"
      closable
      color="success"
      @click:close="isSuccessChipVisible = !isSuccessChipVisible"
    >
      Success
    </VChip>

    <VChip
      v-if="isInfoChipVisible"
      closable
      color="info"
      @click:close="isInfoChipVisible = !isInfoChipVisible"
    >
      Info
    </VChip>

    <VChip
      v-if="isWarningChipVisible"
      closable
      color="warning"
      @click:close="isWarningChipVisible = !isWarningChipVisible"
    >
      Warning
    </VChip>

    <VChip
      v-if="isErrorChipVisible"
      closable
      color="error"
      @click:close="isErrorChipVisible = !isErrorChipVisible"
    >
      Error
    </VChip>
  </div>
</template>
`},Pe={ts:`<template>
  <div class="demo-space-x">
    <VChip>
      Default
    </VChip>

    <VChip color="primary">
      Primary
    </VChip>

    <VChip color="secondary">
      Secondary
    </VChip>

    <VChip color="success">
      Success
    </VChip>

    <VChip color="info">
      Info
    </VChip>

    <VChip color="warning">
      Warning
    </VChip>

    <VChip color="error">
      Error
    </VChip>
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VChip>
      Default
    </VChip>

    <VChip color="primary">
      Primary
    </VChip>

    <VChip color="secondary">
      Secondary
    </VChip>

    <VChip color="success">
      Success
    </VChip>

    <VChip color="info">
      Info
    </VChip>

    <VChip color="warning">
      Warning
    </VChip>

    <VChip color="error">
      Error
    </VChip>
  </div>
</template>
`},Ee={ts:`<template>
  <div class="demo-space-x">
    <VChip variant="elevated">
      Default
    </VChip>

    <VChip
      color="primary"
      variant="elevated"
    >
      Primary
    </VChip>

    <VChip
      color="secondary"
      variant="elevated"
    >
      Secondary
    </VChip>

    <VChip
      color="success"
      variant="elevated"
    >
      Success
    </VChip>

    <VChip
      color="info"
      variant="elevated"
    >
      Info
    </VChip>

    <VChip
      color="warning"
      variant="elevated"
    >
      Warning
    </VChip>

    <VChip
      color="error"
      variant="elevated"
    >
      Error
    </VChip>
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VChip variant="elevated">
      Default
    </VChip>

    <VChip
      color="primary"
      variant="elevated"
    >
      Primary
    </VChip>

    <VChip
      color="secondary"
      variant="elevated"
    >
      Secondary
    </VChip>

    <VChip
      color="success"
      variant="elevated"
    >
      Success
    </VChip>

    <VChip
      color="info"
      variant="elevated"
    >
      Info
    </VChip>

    <VChip
      color="warning"
      variant="elevated"
    >
      Warning
    </VChip>

    <VChip
      color="error"
      variant="elevated"
    >
      Error
    </VChip>
  </div>
</template>
`},$e={ts:`<script lang="ts" setup>
const isMenuVisible = ref(false)
<\/script>

<template>
  <VMenu
    v-model="isMenuVisible"
    transition="scale-transition"
  >
    <!-- v-menu activator -->
    <template #activator="{ props }">
      <VChip v-bind="props">
        VueJS
      </VChip>
    </template>

    <!-- v-menu list -->
    <VList>
      <VListItem>
        <VListItemTitle class="mb-2">
          VueJS
        </VListItemTitle>
        <VListItemSubtitle>The Progressive JavaScript Framework</VListItemSubtitle>

        <template #append>
          <VListItemAction class="ms-3">
            <VBtn
              icon
              variant="text"
              size="x-small"
              color="default"
              @click="isMenuVisible = false"
            >
              <VIcon
                size="20"
                icon="tabler-x"
              />
            </VBtn>
          </VListItemAction>
        </template>
      </VListItem>
    </VList>
  </VMenu>
</template>
`,js:`<script setup>
const isMenuVisible = ref(false)
<\/script>

<template>
  <VMenu
    v-model="isMenuVisible"
    transition="scale-transition"
  >
    <!-- v-menu activator -->
    <template #activator="{ props }">
      <VChip v-bind="props">
        VueJS
      </VChip>
    </template>

    <!-- v-menu list -->
    <VList>
      <VListItem>
        <VListItemTitle class="mb-2">
          VueJS
        </VListItemTitle>
        <VListItemSubtitle>The Progressive JavaScript Framework</VListItemSubtitle>

        <template #append>
          <VListItemAction class="ms-3">
            <VBtn
              icon
              variant="text"
              size="x-small"
              color="default"
              @click="isMenuVisible = false"
            >
              <VIcon
                size="20"
                icon="tabler-x"
              />
            </VBtn>
          </VListItemAction>
        </template>
      </VListItem>
    </VList>
  </VMenu>
</template>
`},we={ts:`<script lang="ts" setup>
const chips = ref(['Programming', 'Playing games', 'Sleeping'])
const items = ref(['Streaming', 'Eating', 'Programming', 'Playing games', 'Sleeping'])
<\/script>

<template>
  <AppCombobox
    v-model="chips"
    chips
    clearable
    multiple
    closable-chips
    clear-icon="tabler-circle-x"
    :items="items"
    label="Your favorite hobbies"
    prepend-icon="tabler-filter"
  />
</template>
`,js:`<script setup>
const chips = ref([
  'Programming',
  'Playing games',
  'Sleeping',
])

const items = ref([
  'Streaming',
  'Eating',
  'Programming',
  'Playing games',
  'Sleeping',
])
<\/script>

<template>
  <AppCombobox
    v-model="chips"
    chips
    clearable
    multiple
    closable-chips
    clear-icon="tabler-circle-x"
    :items="items"
    label="Your favorite hobbies"
    prepend-icon="tabler-filter"
  />
</template>
`},We={ts:`<template>
  <div class="demo-space-x">
    <VChip variant="outlined">
      Default
    </VChip>

    <VChip
      color="primary"
      variant="outlined"
    >
      Primary
    </VChip>

    <VChip
      color="secondary"
      variant="outlined"
    >
      Secondary
    </VChip>

    <VChip
      color="success"
      variant="outlined"
    >
      Success
    </VChip>

    <VChip
      color="info"
      variant="outlined"
    >
      Info
    </VChip>

    <VChip
      color="warning"
      variant="outlined"
    >
      Warning
    </VChip>

    <VChip
      color="error"
      variant="outlined"
    >
      Error
    </VChip>
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VChip variant="outlined">
      Default
    </VChip>

    <VChip
      color="primary"
      variant="outlined"
    >
      Primary
    </VChip>

    <VChip
      color="secondary"
      variant="outlined"
    >
      Secondary
    </VChip>

    <VChip
      color="success"
      variant="outlined"
    >
      Success
    </VChip>

    <VChip
      color="info"
      variant="outlined"
    >
      Info
    </VChip>

    <VChip
      color="warning"
      variant="outlined"
    >
      Warning
    </VChip>

    <VChip
      color="error"
      variant="outlined"
    >
      Error
    </VChip>
  </div>
</template>
`},ze={ts:`<template>
  <div class="demo-space-x">
    <VChip :label="false">
      Default
    </VChip>

    <VChip
      :label="false"
      color="primary"
    >
      Primary
    </VChip>

    <VChip
      :label="false"
      color="secondary"
    >
      Secondary
    </VChip>

    <VChip
      :label="false"
      color="success"
    >
      Success
    </VChip>

    <VChip
      :label="false"
      color="info"
    >
      Info
    </VChip>

    <VChip
      :label="false"
      color="warning"
    >
      Warning
    </VChip>

    <VChip
      :label="false"
      color="error"
    >
      Error
    </VChip>
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VChip :label="false">
      Default
    </VChip>

    <VChip
      :label="false"
      color="primary"
    >
      Primary
    </VChip>

    <VChip
      :label="false"
      color="secondary"
    >
      Secondary
    </VChip>

    <VChip
      :label="false"
      color="success"
    >
      Success
    </VChip>

    <VChip
      :label="false"
      color="info"
    >
      Info
    </VChip>

    <VChip
      :label="false"
      color="warning"
    >
      Warning
    </VChip>

    <VChip
      :label="false"
      color="error"
    >
      Error
    </VChip>
  </div>
</template>
`},Le={ts:`<template>
  <div class="demo-space-x">
    <VChip size="x-small">
      x-small chip
    </VChip>

    <VChip size="small">
      small chip
    </VChip>

    <VChip size="default">
      Default
    </VChip>

    <VChip size="large">
      large chip
    </VChip>

    <VChip size="x-large">
      x-large chip
    </VChip>
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VChip size="x-small">
      x-small chip
    </VChip>

    <VChip size="small">
      small chip
    </VChip>

    <VChip size="default">
      Default
    </VChip>

    <VChip size="large">
      large chip
    </VChip>

    <VChip size="x-large">
      x-large chip
    </VChip>
  </div>
</template>
`},Ae={ts:`<script setup lang="ts">
import avatar1 from '@images/avatars/avatar-1.png'
import avatar2 from '@images/avatars/avatar-2.png'
import avatar3 from '@images/avatars/avatar-3.png'
import avatar4 from '@images/avatars/avatar-4.png'
<\/script>

<template>
  <div class="demo-space-x">
    <VChip>
      <VAvatar
        start
        :image="avatar1"
      />
      <span>John Doe</span>
    </VChip>

    <VChip>
      <VAvatar
        start
        :image="avatar2"
      />
      <span>Darcy Nooser</span>
    </VChip>

    <VChip
      pill
      :label="false"
      :prepend-avatar="avatar3"
    >
      <span>Felicia Risker</span>
    </VChip>

    <VChip
      pill
      :label="false"
    >
      <VAvatar
        start
        :image="avatar4"
      />
      <span>Minnie Mostly</span>
    </VChip>
  </div>
</template>
`,js:`<script setup>
import avatar1 from '@images/avatars/avatar-1.png'
import avatar2 from '@images/avatars/avatar-2.png'
import avatar3 from '@images/avatars/avatar-3.png'
import avatar4 from '@images/avatars/avatar-4.png'
<\/script>

<template>
  <div class="demo-space-x">
    <VChip>
      <VAvatar
        start
        :image="avatar1"
      />
      <span>John Doe</span>
    </VChip>

    <VChip>
      <VAvatar
        start
        :image="avatar2"
      />
      <span>Darcy Nooser</span>
    </VChip>

    <VChip
      pill
      :label="false"
      :prepend-avatar="avatar3"
    >
      <span>Felicia Risker</span>
    </VChip>

    <VChip
      pill
      :label="false"
    >
      <VAvatar
        start
        :image="avatar4"
      />
      <span>Minnie Mostly</span>
    </VChip>
  </div>
</template>
`},Me={ts:`<template>
  <div class="demo-space-x">
    <VChip>
      <VIcon
        start
        icon="tabler-user"
      />
      Account
    </VChip>

    <VChip color="primary">
      <VIcon
        start
        icon="tabler-star"
      />
      Premium
    </VChip>

    <VChip color="secondary">
      <VIcon
        start
        icon="tabler-cake"
      />
      1 Year
    </VChip>

    <VChip color="success">
      <VIcon
        start
        icon="tabler-bell"
      />
      Notification
    </VChip>

    <VChip color="info">
      <VIcon
        start
        icon="tabler-messages"
      />
      Message
    </VChip>

    <VChip color="warning">
      <VIcon
        start
        icon="tabler-alert-triangle"
      />
      Warning
    </VChip>

    <VChip color="error">
      <VIcon
        start
        icon="tabler-alert-circle"
      />
      Error
    </VChip>
  </div>
</template>
`,js:`<template>
  <div class="demo-space-x">
    <VChip>
      <VIcon
        start
        icon="tabler-user"
      />
      Account
    </VChip>

    <VChip color="primary">
      <VIcon
        start
        icon="tabler-star"
      />
      Premium
    </VChip>

    <VChip color="secondary">
      <VIcon
        start
        icon="tabler-cake"
      />
      1 Year
    </VChip>

    <VChip color="success">
      <VIcon
        start
        icon="tabler-bell"
      />
      Notification
    </VChip>

    <VChip color="info">
      <VIcon
        start
        icon="tabler-messages"
      />
      Message
    </VChip>

    <VChip color="warning">
      <VIcon
        start
        icon="tabler-alert-triangle"
      />
      Warning
    </VChip>

    <VChip color="error">
      <VIcon
        start
        icon="tabler-alert-circle"
      />
      Error
    </VChip>
  </div>
</template>
`},Te=t("p",null,[a("Use "),t("code",null,"color"),a(" prop to change the background color of chips.")],-1),Je=t("p",null,[a("Use "),t("code",null,"elevated"),a(" variant option to create filled chips.")],-1),je=t("p",null,[a("Use "),t("code",null,"outlined"),a(" variant option to create outline border chips.")],-1),Ne=t("p",null,[a("To use the rounded chip, set "),t("code",null,"label"),a(" props value to "),t("strong",null,"false"),a(".")],-1),Be=t("p",null,[a("Closable chips can be controlled with a "),t("code",null,"v-model"),a(".")],-1),Re=t("p",null,"Chips can use text or any icon available in the Material Icons font library.",-1),Ue=t("p",null,[a("Use "),t("code",null,"pill"),a(" prop to remove the "),t("code",null,"v-avatar"),a(" padding.")],-1),Fe=t("p",null,[a("The "),t("code",null,"v-chip"),a(" component can have various sizes from "),t("code",null,"x-small"),a(" to "),t("code",null,"x-large"),a(".")],-1),Ye=t("p",null,[a("Selects can use "),t("code",null,"chips"),a(" to display the selected data. Try adding your own tags below.")],-1),Ge=t("p",null,[a("Chips can be combined with "),t("code",null,"v-menu"),a(" to enable a specific set of actions for a chip.")],-1),oi=x({__name:"chip",setup(p){return(s,m)=>{const d=De,o=Y,v=ye,b=_e,S=Ve,D=pe,n=ce,C=te,P=X,E=q,$=O;return c(),V(G,{class:"match-height"},{default:i(()=>[e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Color",code:Pe},{default:i(()=>[Te,e(d)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Elevated",code:Ee},{default:i(()=>[Je,e(v)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Outlined",code:We},{default:i(()=>[je,e(b)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Rounded",code:ze},{default:i(()=>[Ne,e(S)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Closable",code:ke},{default:i(()=>[Be,e(D)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"With Icon",code:Me},{default:i(()=>[Re,e(n)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"With Avatar",code:Ae},{default:i(()=>[Ue,e(C)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Sizes",code:Le},{default:i(()=>[Fe,e(P)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"In Selects",code:we},{default:i(()=>[Ye,e(E)]),_:1},8,["code"])]),_:1}),e(u,{cols:"12",md:"6"},{default:i(()=>[e(o,{title:"Expandable",code:$e},{default:i(()=>[Ge,e($)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{oi as default};
