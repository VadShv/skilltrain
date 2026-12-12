import{_ as y,V as _}from"./AppCombobox.vue_vue_type_script_setup_true_lang-Dn5kBCKr.js";import{d as V,r as b,o as f,p as g,j as d,n as r,w as P,aY as D,i as o,g as l,aV as A,bl as w,l as n,h as i,t as h,aE as U,bG as L}from"./main-DEUDBe-H.js";import{a as p,V as v}from"./VRow-vbgUqnz1.js";import{_ as k}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";/* empty css              */import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";(function(){try{var c=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},e=new Error().stack;e&&(c._sentryDebugIds=c._sentryDebugIds||{},c._sentryDebugIds[e]="23098346-46be-4efe-a552-c2cdf8992c4a",c._sentryDebugIdIdentifier="sentry-dbid-23098346-46be-4efe-a552-c2cdf8992c4a")}catch{}})();const R=V({__name:"DemoComboboxClearable",setup(c){const e=b(["Vuetify","Programming"]),s=["Programming","Design","Vue","Vuetify"];return(u,t)=>{const m=y;return f(),g(m,{modelValue:d(e),"onUpdate:modelValue":t[0]||(t[0]=a=>r(e)?e.value=a:null),items:s,label:"Combobox",multiple:"",placeholder:"deployment",clearable:""},null,8,["modelValue"])}}}),N=i("kbd",null,"enter",-1),T=V({__name:"DemoComboboxNoDataWithChips",setup(c){const e=["Gaming","Programming","Vue","Vuetify"],s=b(["Vuetify"]),u=b(null);return P(s,t=>{t.length>5&&D(()=>s.value.pop())}),(t,m)=>{const a=y;return f(),g(a,{modelValue:d(s),"onUpdate:modelValue":m[0]||(m[0]=C=>r(s)?s.value=C:null),"search-input":d(u),"onUpdate:searchInput":m[1]||(m[1]=C=>r(u)?u.value=C:null),items:e,"hide-selected":"","hide-no-data":!1,placeholder:"deployment",hint:"Maximum of 5 tags",label:"Add some tags",multiple:"","persistent-hint":""},{"no-data":o(()=>[l(A,null,{default:o(()=>[l(w,null,{default:o(()=>[n(' No results matching "'),i("strong",null,h(d(u)),1),n('". Press '),N,n(" to create a new one ")]),_:1})]),_:1})]),_:1},8,["modelValue","search-input"])}}}),$=V({__name:"DemoComboboxMultiple",setup(c){const e=b(["Vuetify","Programming"]),s=["Programming","Design","Vue","Vuetify"];return(u,t)=>{const m=y;return f(),g(v,null,{default:o(()=>[l(p,{cols:"12"},{default:o(()=>[l(m,{modelValue:d(e),"onUpdate:modelValue":t[0]||(t[0]=a=>r(e)?e.value=a:null),items:s,placeholder:"deployment",label:"Select a favorite activity or create a new one",multiple:""},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(m,{modelValue:d(e),"onUpdate:modelValue":t[1]||(t[1]=a=>r(e)?e.value=a:null),items:s,placeholder:"deployment",label:"I use chips",multiple:"",chips:""},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(m,{modelValue:d(e),"onUpdate:modelValue":t[2]||(t[2]=a=>r(e)?e.value=a:null),placeholder:"deployment",label:"I'm readonly",chips:"",multiple:"",readonly:""},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(m,{modelValue:d(e),"onUpdate:modelValue":t[3]||(t[3]=a=>r(e)?e.value=a:null),items:s,placeholder:"deployment",label:"I use selection slot",multiple:""},{selection:o(({item:a})=>[l(U,{size:"small"},{prepend:o(()=>[l(L,{start:"",color:"primary",size:"16"},{default:o(()=>[n(h(String(a.title).charAt(0).toUpperCase()),1)]),_:2},1024)]),default:o(()=>[n(" "+h(a.title),1)]),_:2},1024)]),_:1},8,["modelValue"])]),_:1})]),_:1})}}}),j=V({__name:"DemoComboboxVariant",setup(c){const e=b(["Programming"]),s=["Programming","Design","Vue","Vuetify"];return(u,t)=>(f(),g(v,null,{default:o(()=>[l(p,{cols:"12"},{default:o(()=>[l(_,{modelValue:d(e),"onUpdate:modelValue":t[0]||(t[0]=m=>r(e)?e.value=m:null),items:s,multiple:"",placeholder:"deployment",variant:"solo",label:"solo"},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(_,{modelValue:d(e),"onUpdate:modelValue":t[1]||(t[1]=m=>r(e)?e.value=m:null),multiple:"",items:s,placeholder:"deployment",variant:"outlined",label:"Outlined"},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(_,{modelValue:d(e),"onUpdate:modelValue":t[2]||(t[2]=m=>r(e)?e.value=m:null),multiple:"",items:s,placeholder:"deployment",variant:"underlined",label:"Underlined"},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(_,{modelValue:d(e),"onUpdate:modelValue":t[3]||(t[3]=m=>r(e)?e.value=m:null),multiple:"",items:s,placeholder:"deployment",variant:"filled",label:"Filled"},null,8,["modelValue"])]),_:1}),l(p,{cols:"12"},{default:o(()=>[l(_,{modelValue:d(e),"onUpdate:modelValue":t[4]||(t[4]=m=>r(e)?e.value=m:null),multiple:"",items:s,variant:"plain",placeholder:"deployment",label:"Plain"},null,8,["modelValue"])]),_:1})]),_:1}))}}),S=V({__name:"DemoComboboxDensity",setup(c){const e=b(["Vuetify","Programming"]),s=["Programming","Design","Vue","Vuetify"];return(u,t)=>{const m=y;return f(),g(m,{modelValue:d(e),"onUpdate:modelValue":t[0]||(t[0]=a=>r(e)?e.value=a:null),items:s,label:"Combobox",density:"compact",placeholder:"deployment",multiple:""},null,8,["modelValue"])}}}),z=V({__name:"DemoComboboxBasic",setup(c){const e=b("Programming"),s=["Programming","Design","Vue","Vuetify"];return(u,t)=>{const m=y;return f(),g(m,{modelValue:d(e),"onUpdate:modelValue":t[0]||(t[0]=a=>r(e)?e.value=a:null),items:s,placeholder:"deployment"},null,8,["modelValue"])}}}),B={ts:`<script lang="ts" setup>
const selectedItem = ref('Programming')
const items = ['Programming', 'Design', 'Vue', 'Vuetify']
<\/script>

<template>
  <AppCombobox
    v-model="selectedItem"
    :items="items"
    placeholder="deployment"
  />
</template>
`,js:`<script setup>
const selectedItem = ref('Programming')

const items = [
  'Programming',
  'Design',
  'Vue',
  'Vuetify',
]
<\/script>

<template>
  <AppCombobox
    v-model="selectedItem"
    :items="items"
    placeholder="deployment"
  />
</template>
`},M={ts:`<script lang="ts" setup>
const select = ref(['Vuetify', 'Programming'])
const items = ['Programming', 'Design', 'Vue', 'Vuetify']
<\/script>

<template>
  <AppCombobox
    v-model="select"
    :items="items"
    label="Combobox"
    multiple
    placeholder="deployment"
    clearable
  />
</template>
`,js:`<script setup>
const select = ref([
  'Vuetify',
  'Programming',
])

const items = [
  'Programming',
  'Design',
  'Vue',
  'Vuetify',
]
<\/script>

<template>
  <AppCombobox
    v-model="select"
    :items="items"
    label="Combobox"
    multiple
    placeholder="deployment"
    clearable
  />
</template>
`},G={ts:`<script lang="ts" setup>
const select = ref(['Vuetify', 'Programming'])
const items = ['Programming', 'Design', 'Vue', 'Vuetify']
<\/script>

<template>
  <AppCombobox
    v-model="select"
    :items="items"
    label="Combobox"
    density="compact"
    placeholder="deployment"
    multiple
  />
</template>
`,js:`<script setup>
const select = ref([
  'Vuetify',
  'Programming',
])

const items = [
  'Programming',
  'Design',
  'Vue',
  'Vuetify',
]
<\/script>

<template>
  <AppCombobox
    v-model="select"
    :items="items"
    label="Combobox"
    density="compact"
    placeholder="deployment"
    multiple
  />
</template>
`},W={ts:`<script lang="ts" setup>
const selectedItem = ref(['Vuetify', 'Programming'])
const items = ['Programming', 'Design', 'Vue', 'Vuetify']
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        :items="items"
        placeholder="deployment"
        label="Select a favorite activity or create a new one"
        multiple
      />
    </VCol>

    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        :items="items"
        placeholder="deployment"
        label="I use chips"
        multiple
        chips
      />
    </VCol>

    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        placeholder="deployment"
        label="I'm readonly"
        chips
        multiple
        readonly
      />
    </VCol>

    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        :items="items"
        placeholder="deployment"
        label="I use selection slot"
        multiple
      >
        <template #selection="{ item }">
          <VChip size="small">
            <template #prepend>
              <VAvatar
                start
                color="primary"
                size="16"
              >
                {{ String(item.title).charAt(0).toUpperCase() }}
              </VAvatar>
            </template>

            {{ item.title }}
          </VChip>
        </template>
      </AppCombobox>
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const selectedItem = ref([
  'Vuetify',
  'Programming',
])

const items = [
  'Programming',
  'Design',
  'Vue',
  'Vuetify',
]
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        :items="items"
        placeholder="deployment"
        label="Select a favorite activity or create a new one"
        multiple
      />
    </VCol>

    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        :items="items"
        placeholder="deployment"
        label="I use chips"
        multiple
        chips
      />
    </VCol>

    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        placeholder="deployment"
        label="I'm readonly"
        chips
        multiple
        readonly
      />
    </VCol>

    <VCol cols="12">
      <AppCombobox
        v-model="selectedItem"
        :items="items"
        placeholder="deployment"
        label="I use selection slot"
        multiple
      >
        <template #selection="{ item }">
          <VChip size="small">
            <template #prepend>
              <VAvatar
                start
                color="primary"
                size="16"
              >
                {{ String(item.title).charAt(0).toUpperCase() }}
              </VAvatar>
            </template>

            {{ item.title }}
          </VChip>
        </template>
      </AppCombobox>
    </VCol>
  </VRow>
</template>
`},F={ts:`<script lang="ts" setup>
const items = ['Gaming', 'Programming', 'Vue', 'Vuetify']
const selectedList = ref(['Vuetify'])
const search = ref(null)

watch(selectedList, value => {
  if (value.length > 5)
    nextTick(() => selectedList.value.pop())
})
<\/script>

<template>
  <AppCombobox
    v-model="selectedList"
    v-model:search-input="search"
    :items="items"
    hide-selected
    :hide-no-data="false"
    placeholder="deployment"
    hint="Maximum of 5 tags"
    label="Add some tags"
    multiple
    persistent-hint
  >
    <template #no-data>
      <VListItem>
        <VListItemTitle>
          No results matching "<strong>{{ search }}</strong>". Press <kbd>enter</kbd> to create a new one
        </VListItemTitle>
      </VListItem>
    </template>
  </AppCombobox>
</template>
`,js:`<script setup>
const items = [
  'Gaming',
  'Programming',
  'Vue',
  'Vuetify',
]

const selectedList = ref(['Vuetify'])
const search = ref(null)

watch(selectedList, value => {
  if (value.length > 5)
    nextTick(() => selectedList.value.pop())
})
<\/script>

<template>
  <AppCombobox
    v-model="selectedList"
    v-model:search-input="search"
    :items="items"
    hide-selected
    :hide-no-data="false"
    placeholder="deployment"
    hint="Maximum of 5 tags"
    label="Add some tags"
    multiple
    persistent-hint
  >
    <template #no-data>
      <VListItem>
        <VListItemTitle>
          No results matching "<strong>{{ search }}</strong>". Press <kbd>enter</kbd> to create a new one
        </VListItemTitle>
      </VListItem>
    </template>
  </AppCombobox>
</template>
`},O={ts:`<script lang="ts" setup>
const selectedItem = ref(['Programming'])
const items = ['Programming', 'Design', 'Vue', 'Vuetify']
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        :items="items"
        multiple
        placeholder="deployment"
        variant="solo"
        label="solo"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        placeholder="deployment"
        variant="outlined"
        label="Outlined"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        placeholder="deployment"
        variant="underlined"
        label="Underlined"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        placeholder="deployment"
        variant="filled"
        label="Filled"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        variant="plain"
        placeholder="deployment"
        label="Plain"
      />
    </VCol>
  </VRow>
</template>
`,js:`<script setup>
const selectedItem = ref(['Programming'])

const items = [
  'Programming',
  'Design',
  'Vue',
  'Vuetify',
]
<\/script>

<template>
  <VRow>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        :items="items"
        multiple
        placeholder="deployment"
        variant="solo"
        label="solo"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        placeholder="deployment"
        variant="outlined"
        label="Outlined"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        placeholder="deployment"
        variant="underlined"
        label="Underlined"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        placeholder="deployment"
        variant="filled"
        label="Filled"
      />
    </VCol>
    <VCol cols="12">
      <VCombobox
        v-model="selectedItem"
        multiple
        :items="items"
        variant="plain"
        placeholder="deployment"
        label="Plain"
      />
    </VCol>
  </VRow>
</template>
`},E=i("p",null,"With Combobox, you can allow a user to create new values that may not be present in a provided items list.",-1),Y=i("p",null,[n(" You can use "),i("code",null,"Density"),n(" prop to reduce combobox height and lower max height of list items. Available options are: "),i("code",null,"default"),n(", "),i("code",null,"comfortable"),n(", and "),i("code",null,"compact"),n(". ")],-1),q=i("p",null,[n("Use "),i("code",null,"solo"),n(", "),i("code",null,"outlined"),n(", "),i("code",null,"underlined"),n(", "),i("code",null,"filled"),n(" and "),i("code",null,"plain"),n(" options of "),i("code",null,"variant"),n(" prop to change the look of combobox. ")],-1),H=i("p",null,"Previously known as tags - user is allowed to enter more than 1 value",-1),J=i("p",null,"Previously known as tags - user is allowed to enter more than 1 value",-1),K=i("p",null,[n("Use "),i("code",null,"clearable"),n(" prop to clear combobox.")],-1),ae=V({__name:"combobox",setup(c){return(e,s)=>{const u=z,t=k,m=S,a=j,C=$,x=T,I=R;return f(),g(v,{class:"match-height"},{default:o(()=>[l(p,{cols:"12",md:"6"},{default:o(()=>[l(t,{title:"Basic",code:B},{default:o(()=>[E,l(u)]),_:1},8,["code"])]),_:1}),l(p,{cols:"12",md:"6"},{default:o(()=>[l(t,{title:"Density",code:G},{default:o(()=>[Y,l(m)]),_:1},8,["code"])]),_:1}),l(p,{cols:"12",md:"6"},{default:o(()=>[l(t,{title:"Variant",code:O},{default:o(()=>[q,l(a)]),_:1},8,["code"])]),_:1}),l(p,{cols:"12",md:"6"},{default:o(()=>[l(t,{title:"Multiple",code:W},{default:o(()=>[H,l(C)]),_:1},8,["code"])]),_:1}),l(p,{cols:"12",md:"6"},{default:o(()=>[l(t,{title:"No data with chips",code:F},{default:o(()=>[J,l(x)]),_:1},8,["code"])]),_:1}),l(p,{cols:"12",md:"6"},{default:o(()=>[l(t,{title:"Clearable",code:M},{default:o(()=>[K,l(I)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{ae as default};
