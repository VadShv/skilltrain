import{V as c}from"./VFileInput-pfpvcKqp.js";import{d as f,r as h,w as x,o as p,p as u,j as F,n as b,i as n,f as S,F as N,s as k,aE as L,l,t as U,a$ as d,g as e,h as t}from"./main-DEUDBe-H.js";import{a as s,V}from"./VRow-vbgUqnz1.js";import{_ as A}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";/* empty css              */import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";(function(){try{var a=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},i=new Error().stack;i&&(a._sentryDebugIds=a._sentryDebugIds||{},a._sentryDebugIds[i]="7135408e-d04e-443a-a9a6-75f4b0ea7480",a._sentryDebugIdIdentifier="sentry-dbid-7135408e-d04e-443a-a9a6-75f4b0ea7480")}catch{}})();const B=f({__name:"DemoFileInputLoading",setup(a){const i=h(),r=h(!0);return x(i,()=>{r.value=!i.value[0]}),(m,o)=>(p(),u(c,{modelValue:F(i),"onUpdate:modelValue":o[0]||(o[0]=_=>b(i)?i.value=_:null),loading:F(r),color:"primary",label:"File input",variant:"outlined"},null,8,["modelValue","loading"]))}}),P=f({__name:"DemoFileInputSelectionSlot",setup(a){const i=h([]);return(r,m)=>(p(),u(c,{modelValue:F(i),"onUpdate:modelValue":m[0]||(m[0]=o=>b(i)?i.value=o:null),multiple:"",placeholder:"Upload your documents",label:"File input","prepend-icon":"tabler-paperclip"},{selection:n(({fileNames:o})=>[(p(!0),S(N,null,k(o,_=>(p(),u(L,{key:_,label:"",size:"small",color:"primary",class:"me-2"},{default:n(()=>[l(U(_),1)]),_:2},1024))),128))]),_:1},8,["modelValue"]))}}),R=f({__name:"DemoFileInputValidation",setup(a){const i=[r=>!r||!r.length||r[0].size<1e6||"Avatar size should be less than 1 MB!"];return(r,m)=>(p(),u(c,{rules:i,label:"Avatar",accept:"image/png, image/jpeg, image/bmp",placeholder:"Pick an avatar","prepend-icon":"tabler-camera"}))}}),M={};function T(a,i){return p(),u(c,{"show-size":"",label:"File input"})}const E=d(M,[["render",T]]),O={};function Y(a,i){return p(),u(c,{label:"File input","prepend-icon":"tabler-camera"})}const W=d(O,[["render",Y]]),q={};function G(a,i){return p(),u(c,{multiple:"",label:"File input"})}const H=d(q,[["render",G]]),J={};function K(a,i){return p(),u(c,{"show-size":"",counter:"",multiple:"",label:"File input"})}const Q=d(J,[["render",K]]),X={};function Z(a,i){return p(),u(c,{chips:"",label:"File input w/ chips"})}const ee=d(X,[["render",Z]]),le={};function te(a,i){return p(),u(c,{accept:"image/*",label:"File input"})}const ne=d(le,[["render",te]]),ie={};function oe(a,i){return p(),u(V,null,{default:n(()=>[e(s,{cols:"12",sm:"6"},{default:n(()=>[e(c,{label:"Outlined"})]),_:1}),e(s,{cols:"12",sm:"6"},{default:n(()=>[e(c,{label:"Filled",variant:"filled"})]),_:1}),e(s,{cols:"12",sm:"6"},{default:n(()=>[e(c,{label:"Solo",variant:"solo"})]),_:1}),e(s,{cols:"12",sm:"6"},{default:n(()=>[e(c,{label:"Plain",variant:"plain"})]),_:1}),e(s,{cols:"12",sm:"6"},{default:n(()=>[e(c,{label:"Underlined",variant:"underlined",density:"default"})]),_:1})]),_:1})}const ae=d(ie,[["render",oe]]),se={};function ce(a,i){return p(),u(c,{label:"File input",density:"compact"})}const pe=d(se,[["render",ce]]),ue={};function re(a,i){return p(),u(c,{label:"File input"})}const de=d(ue,[["render",re]]),me={ts:`<template>
  <VFileInput
    accept="image/*"
    label="File input"
  />
</template>
`,js:`<template>
  <VFileInput
    accept="image/*"
    label="File input"
  />
</template>
`},_e={ts:`<template>
  <VFileInput label="File input" />
</template>
`,js:`<template>
  <VFileInput label="File input" />
</template>
`},fe={ts:`<template>
  <VFileInput
    chips
    label="File input w/ chips"
  />
</template>
`,js:`<template>
  <VFileInput
    chips
    label="File input w/ chips"
  />
</template>
`},he={ts:`<template>
  <VFileInput
    show-size
    counter
    multiple
    label="File input"
  />
</template>
`,js:`<template>
  <VFileInput
    show-size
    counter
    multiple
    label="File input"
  />
</template>
`},Fe={ts:`<template>
  <VFileInput
    label="File input"
    density="compact"
  />
</template>
`,js:`<template>
  <VFileInput
    label="File input"
    density="compact"
  />
</template>
`},be={ts:`<script setup lang="ts">
const file = ref()
const loading = ref(true)

watch(file, () => {
  loading.value = !file.value[0]
})
<\/script>

<template>
  <VFileInput
    v-model="file"
    :loading="loading"
    color="primary"
    label="File input"
    variant="outlined"
  />
</template>
`,js:`<script setup>
const file = ref()
const loading = ref(true)

watch(file, () => {
  loading.value = !file.value[0]
})
<\/script>

<template>
  <VFileInput
    v-model="file"
    :loading="loading"
    color="primary"
    label="File input"
    variant="outlined"
  />
</template>
`},Ve={ts:`<template>
  <VFileInput
    multiple
    label="File input"
  />
</template>
`,js:`<template>
  <VFileInput
    multiple
    label="File input"
  />
</template>
`},ge={ts:`<template>
  <VFileInput
    label="File input"
    prepend-icon="tabler-camera"
  />
</template>
`,js:`<template>
  <VFileInput
    label="File input"
    prepend-icon="tabler-camera"
  />
</template>
`},Ie={ts:`<script lang="ts" setup>
const files = ref<File[]>([])
<\/script>

<template>
  <VFileInput
    v-model="files"
    multiple
    placeholder="Upload your documents"
    label="File input"
    prepend-icon="tabler-paperclip"
  >
    <template #selection="{ fileNames }">
      <template
        v-for="fileName in fileNames"
        :key="fileName"
      >
        <VChip
          label
          size="small"
          color="primary"
          class="me-2"
        >
          {{ fileName }}
        </VChip>
      </template>
    </template>
  </VFileInput>
</template>
`,js:`<script setup>
const files = ref([])
<\/script>

<template>
  <VFileInput
    v-model="files"
    multiple
    placeholder="Upload your documents"
    label="File input"
    prepend-icon="tabler-paperclip"
  >
    <template #selection="{ fileNames }">
      <template
        v-for="fileName in fileNames"
        :key="fileName"
      >
        <VChip
          label
          size="small"
          color="primary"
          class="me-2"
        >
          {{ fileName }}
        </VChip>
      </template>
    </template>
  </VFileInput>
</template>
`},ve={ts:`<template>
  <VFileInput
    show-size
    label="File input"
  />
</template>
`,js:`<template>
  <VFileInput
    show-size
    label="File input"
  />
</template>
`},ye={ts:`<script lang="ts" setup>
const rules = [
  (fileList: FileList) => !fileList || !fileList.length || fileList[0].size < 1000000 || 'Avatar size should be less than 1 MB!',
]
<\/script>

<template>
  <VFileInput
    :rules="rules"
    label="Avatar"
    accept="image/png, image/jpeg, image/bmp"
    placeholder="Pick an avatar"
    prepend-icon="tabler-camera"
  />
</template>
`,js:`<script setup>
const rules = [fileList => !fileList || !fileList.length || fileList[0].size < 1000000 || 'Avatar size should be less than 1 MB!']
<\/script>

<template>
  <VFileInput
    :rules="rules"
    label="Avatar"
    accept="image/png, image/jpeg, image/bmp"
    placeholder="Pick an avatar"
    prepend-icon="tabler-camera"
  />
</template>
`},we={ts:`<template>
  <VRow>
    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput label="Outlined" />
    </VCol>

    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Filled"
        variant="filled"
      />
    </VCol>

    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Solo"
        variant="solo"
      />
    </VCol>

    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Plain"
        variant="plain"
      />
    </VCol>
    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Underlined"
        variant="underlined"
        density="default"
      />
    </VCol>
  </VRow>
</template>
`,js:`<template>
  <VRow>
    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput label="Outlined" />
    </VCol>

    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Filled"
        variant="filled"
      />
    </VCol>

    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Solo"
        variant="solo"
      />
    </VCol>

    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Plain"
        variant="plain"
      />
    </VCol>
    <VCol
      cols="12"
      sm="6"
    >
      <VFileInput
        label="Underlined"
        variant="underlined"
        density="default"
      />
    </VCol>
  </VRow>
</template>
`},Ce=t("p",null,[l("The "),t("code",null,"v-file-input"),l(" component is used to selecting files.")],-1),ze=t("p",null,[l("You can reduces the file input height with "),t("code",null,"density"),l(" prop. Available options are: "),t("code",null,"default"),l(", "),t("code",null,"comfortable"),l(", and "),t("code",null,"compact"),l(".")],-1),De=t("p",null,[l("use "),t("code",null,"solo"),l(", "),t("code",null,"filled"),l(", "),t("code",null,"outlined"),l(", "),t("code",null,"plain"),l(" and "),t("code",null,"underlined"),l(" option of "),t("code",null,"variant"),l(" prop to change the look of file input.")],-1),$e=t("p",null,[t("code",null,"v-file-input"),l(" component can accept only specific media formats/file types if you want.")],-1),je=t("p",null,[l("Use "),t("code",null,"chip"),l(" prop to display the selected file as a chip.")],-1),xe=t("p",null,[l("When using the "),t("code",null,"show-size"),l(" property along with "),t("code",null,"counter"),l(", the total number of files and size will be displayed under the input.")],-1),Se=t("p",null,[l(" The "),t("code",null,"v-file-input"),l(" can contain multiple files at the same time when using the "),t("code",null,"multiple"),l(" prop. ")],-1),Ne=t("p",null,[l(" The "),t("code",null,"v-file-input"),l(" has a default "),t("code",null,"prepend-icon"),l(" that can be set on the component or adjusted globally. ")],-1),ke=t("p",null,[l("The displayed size of the selected file(s) can be configured with the "),t("code",null,"show-size"),l(" property.")],-1),Le=t("p",null,[l("You can use the "),t("code",null,"rules"),l(" prop to create your own custom validation parameters.")],-1),Ue=t("p",null,[l("Using the "),t("code",null,"selection"),l(" slot, you can customize the appearance of your input selections.")],-1),Ae=t("p",null,[l("Use "),t("code",null,"loading"),l(" prop to displays linear progress bar.")],-1),qe=f({__name:"file-input",setup(a){return(i,r)=>{const m=de,o=A,_=pe,g=ae,I=ne,v=ee,y=Q,w=H,C=W,z=E,D=R,$=P,j=B;return p(),u(V,{class:"match-height"},{default:n(()=>[e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Basic",code:_e},{default:n(()=>[Ce,e(m)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Density",code:Fe},{default:n(()=>[ze,e(_)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12"},{default:n(()=>[e(o,{title:"Variant",code:we},{default:n(()=>[De,e(g)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Accept",code:me},{default:n(()=>[$e,e(I)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Chips",code:fe},{default:n(()=>[je,e(v)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Counter",code:he},{default:n(()=>[xe,e(y)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Multiple",code:Ve},{default:n(()=>[Se,e(w)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Prepend icon",code:ge},{default:n(()=>[Ne,e(C)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Show size",code:ve},{default:n(()=>[ke,e(z)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Validation",code:ye},{default:n(()=>[Le,e(D)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Selection slot",code:Ie},{default:n(()=>[Ue,e($)]),_:1},8,["code"])]),_:1}),e(s,{cols:"12",md:"6"},{default:n(()=>[e(o,{title:"Loading",code:be},{default:n(()=>[Ae,e(j)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{qe as default};
