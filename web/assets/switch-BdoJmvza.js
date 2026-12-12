import{V as r}from"./VSwitch-CH1Y5v4N.js";import{d as S,r as p,o as w,f,g as t,j as a,n as m,p as v,i as d,l as i,c3 as O,h as n,t as L,F as _,s as D}from"./main-DEUDBe-H.js";import{_ as $}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import{a as b,V as C}from"./VRow-vbgUqnz1.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";import"./VCard-V3kWiwmP.js";import"./VCardText-CNmRcFNV.js";/* empty css              */(function(){try{var h=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},e=new Error().stack;e&&(h._sentryDebugIds=h._sentryDebugIds||{},h._sentryDebugIds[e]="dabc70eb-7dcc-4e52-abe7-870f04670e73",h._sentryDebugIdIdentifier="sentry-dbid-dabc70eb-7dcc-4e52-abe7-870f04670e73")}catch{}})();const U={class:"demo-space-x"},T=S({__name:"DemoSwitchStates",setup(h){const e=p("on"),o=p("on"),c=p(!0);return(l,s)=>(w(),f("div",U,[t(r,{modelValue:a(e),"onUpdate:modelValue":s[0]||(s[0]=u=>m(e)?e.value=u:null),value:"on",label:"On"},null,8,["modelValue"]),t(r,{label:"Off"}),t(r,{modelValue:a(o),"onUpdate:modelValue":s[1]||(s[1]=u=>m(o)?o.value=u:null),value:"on",disabled:"",label:"On disabled"},null,8,["modelValue"]),t(r,{disabled:"",label:"Off disabled"}),t(r,{modelValue:a(c),"onUpdate:modelValue":s[2]||(s[2]=u=>m(c)?c.value=u:null),loading:"warning",label:`${a(c)?"On":"Off"} loading`},null,8,["modelValue","label"])]))}}),J={class:"demo-space-x"},A=S({__name:"DemoSwitchTrueAndFalseValue",setup(h){const e=p(1),o=p("Show");return(c,l)=>(w(),f("div",J,[t(r,{modelValue:a(e),"onUpdate:modelValue":l[0]||(l[0]=s=>m(e)?e.value=s:null),label:a(e).toString(),"true-value":1,"false-value":0},null,8,["modelValue","label"]),t(r,{modelValue:a(o),"onUpdate:modelValue":l[1]||(l[1]=s=>m(o)?o.value=s:null),label:a(o).toString(),"true-value":"Show","false-value":"Hide"},null,8,["modelValue","label"])]))}}),I=S({__name:"DemoSwitchLabelSlot",setup(h){const e=p(!1);return(o,c)=>(w(),v(r,{modelValue:a(e),"onUpdate:modelValue":c[0]||(c[0]=l=>m(e)?e.value=l:null)},{label:d(()=>[i(" Turn on the progress: "),t(O,{indeterminate:a(e),class:"ms-2"},null,8,["indeterminate"])]),_:1},8,["modelValue"]))}}),F={class:"demo-space-x"},M={class:"mt-2 mb-0"},P=S({__name:"DemoSwitchModelAsArray",setup(h){const e=p(["John"]);return(o,c)=>(w(),f(_,null,[n("div",F,[t(r,{modelValue:a(e),"onUpdate:modelValue":c[0]||(c[0]=l=>m(e)?e.value=l:null),label:"John",value:"John"},null,8,["modelValue"]),t(r,{modelValue:a(e),"onUpdate:modelValue":c[1]||(c[1]=l=>m(e)?e.value=l:null),label:"Jacob",value:"Jacob"},null,8,["modelValue"])]),n("p",M,L(a(e)),1)],64))}}),j={class:"demo-space-x"},E=S({__name:"DemoSwitchColors",setup(h){const e=p(["Primary","Secondary","Success","Info","Warning","Error"]),o=p(["Primary","Secondary","Success","Info","Warning","Error"]);return(c,l)=>(w(),f("div",j,[(w(!0),f(_,null,D(a(o),s=>(w(),v(r,{key:s,modelValue:a(e),"onUpdate:modelValue":l[0]||(l[0]=u=>m(e)?e.value=u:null),label:s,value:s,color:s.toLowerCase()},null,8,["modelValue","label","value","color"]))),128))]))}}),k={class:"demo-space-x"},z=S({__name:"DemoSwitchInset",setup(h){const e=p(!0),o=p(!1);return(c,l)=>(w(),f("div",k,[t(r,{modelValue:a(e),"onUpdate:modelValue":l[0]||(l[0]=s=>m(e)?e.value=s:null),label:`Switch 1: ${a(e).toString()}`},null,8,["modelValue","label"]),t(r,{modelValue:a(o),"onUpdate:modelValue":l[1]||(l[1]=s=>m(o)?o.value=s:null),label:`Switch 2: ${a(o).toString()}`},null,8,["modelValue","label"])]))}}),B={class:"demo-space-x"},W=S({__name:"DemoSwitchBasic",setup(h){const e=p(!0),o=p(!1),c=l=>{const s=l.toString();return s.charAt(0).toUpperCase()+s.slice(1)};return(l,s)=>(w(),f("div",B,[t(r,{modelValue:a(e),"onUpdate:modelValue":s[0]||(s[0]=u=>m(e)?e.value=u:null),label:c(a(e))},null,8,["modelValue","label"]),t(r,{modelValue:a(o),"onUpdate:modelValue":s[1]||(s[1]=u=>m(o)?o.value=u:null),label:c(a(o))},null,8,["modelValue","label"])]))}}),H={ts:`<script lang="ts" setup>
const toggleSwitch = ref(true)
const toggleFalseSwitch = ref(false)

const capitalizedLabel = (label: boolean) => {
  const convertLabelText = label.toString()

  return convertLabelText.charAt(0).toUpperCase() + convertLabelText.slice(1)
}
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="toggleSwitch"
      :label="capitalizedLabel(toggleSwitch)"
    />

    <VSwitch
      v-model="toggleFalseSwitch"
      :label="capitalizedLabel(toggleFalseSwitch)"
    />
  </div>
</template>
`,js:`<script setup>
const toggleSwitch = ref(true)
const toggleFalseSwitch = ref(false)

const capitalizedLabel = label => {
  const convertLabelText = label.toString()
  
  return convertLabelText.charAt(0).toUpperCase() + convertLabelText.slice(1)
}
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="toggleSwitch"
      :label="capitalizedLabel(toggleSwitch)"
    />

    <VSwitch
      v-model="toggleFalseSwitch"
      :label="capitalizedLabel(toggleFalseSwitch)"
    />
  </div>
</template>
`},N={ts:`<script lang="ts" setup>
const selectedSwitch = ref(['Primary', 'Secondary', 'Success', 'Info', 'Warning', 'Error'])
const switches = ref(['Primary', 'Secondary', 'Success', 'Info', 'Warning', 'Error'])
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-for="item in switches"
      :key="item"
      v-model="selectedSwitch"
      :label="item"
      :value="item"
      :color="item.toLowerCase()"
    />
  </div>
</template>
`,js:`<script setup>
const selectedSwitch = ref([
  'Primary',
  'Secondary',
  'Success',
  'Info',
  'Warning',
  'Error',
])

const switches = ref([
  'Primary',
  'Secondary',
  'Success',
  'Info',
  'Warning',
  'Error',
])
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-for="item in switches"
      :key="item"
      v-model="selectedSwitch"
      :label="item"
      :value="item"
      :color="item.toLowerCase()"
    />
  </div>
</template>
`},R={ts:`<script lang="ts" setup>
const insetSwitch1 = ref(true)
const insetSwitch2 = ref(false)
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="insetSwitch1"
      :label="\`Switch 1: \${insetSwitch1.toString()}\`"
    />
    <VSwitch
      v-model="insetSwitch2"
      :label="\`Switch 2: \${insetSwitch2.toString()}\`"
    />
  </div>
</template>
`,js:`<script setup>
const insetSwitch1 = ref(true)
const insetSwitch2 = ref(false)
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="insetSwitch1"
      :label="\`Switch 1: \${insetSwitch1.toString()}\`"
    />
    <VSwitch
      v-model="insetSwitch2"
      :label="\`Switch 2: \${insetSwitch2.toString()}\`"
    />
  </div>
</template>
`},q={ts:`<script lang="ts" setup>
const switchMe = ref(false)
<\/script>

<template>
  <VSwitch v-model="switchMe">
    <template #label>
      Turn on the progress: <VProgressCircular
        :indeterminate="switchMe"
        class="ms-2"
      />
    </template>
  </VSwitch>
</template>
`,js:`<script setup>
const switchMe = ref(false)
<\/script>

<template>
  <VSwitch v-model="switchMe">
    <template #label>
      Turn on the progress: <VProgressCircular
        :indeterminate="switchMe"
        class="ms-2"
      />
    </template>
  </VSwitch>
</template>
`},G={ts:`<script lang="ts" setup>
const people = ref(['John'])
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="people"
      label="John"
      value="John"
    />

    <VSwitch
      v-model="people"
      label="Jacob"
      value="Jacob"
    />
  </div>

  <p class="mt-2 mb-0">
    {{ people }}
  </p>
</template>
`,js:`<script setup>
const people = ref(['John'])
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="people"
      label="John"
      value="John"
    />

    <VSwitch
      v-model="people"
      label="Jacob"
      value="Jacob"
    />
  </div>

  <p class="mt-2 mb-0">
    {{ people }}
  </p>
</template>
`},K={ts:`<script setup lang="ts">
const switchOn = ref('on')
const switchOnDisabled = ref('on')
const switchOnLoading = ref(true)
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="switchOn"
      value="on"
      label="On"
    />

    <VSwitch label="Off" />

    <VSwitch
      v-model="switchOnDisabled"
      value="on"
      disabled
      label="On disabled"
    />

    <VSwitch
      disabled
      label="Off disabled"
    />

    <VSwitch
      v-model="switchOnLoading"
      loading="warning"
      :label="\`\${switchOnLoading ? 'On' : 'Off'} loading\`"
    />
  </div>
</template>
`,js:`<script setup>
const switchOn = ref('on')
const switchOnDisabled = ref('on')
const switchOnLoading = ref(true)
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="switchOn"
      value="on"
      label="On"
    />

    <VSwitch label="Off" />

    <VSwitch
      v-model="switchOnDisabled"
      value="on"
      disabled
      label="On disabled"
    />

    <VSwitch
      disabled
      label="Off disabled"
    />

    <VSwitch
      v-model="switchOnLoading"
      loading="warning"
      :label="\`\${switchOnLoading ? 'On' : 'Off'} loading\`"
    />
  </div>
</template>
`},Q={ts:`<script lang="ts" setup>
const switch1 = ref(1)
const switch2 = ref('Show')
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="switch1"
      :label="switch1.toString()"
      :true-value="1"
      :false-value="0"
    />

    <VSwitch
      v-model="switch2"
      :label="switch2.toString()"
      true-value="Show"
      false-value="Hide"
    />
  </div>
</template>
`,js:`<script setup>
const switch1 = ref(1)
const switch2 = ref('Show')
<\/script>

<template>
  <div class="demo-space-x">
    <VSwitch
      v-model="switch1"
      :label="switch1.toString()"
      :true-value="1"
      :false-value="0"
    />

    <VSwitch
      v-model="switch2"
      :label="switch2.toString()"
      true-value="Show"
      false-value="Hide"
    />
  </div>
</template>
`},X=n("p",null,[i("A "),n("code",null,"v-switch"),i(" in its simplest form provides a toggle between 2 values.")],-1),Y=n("p",null,[i("To change the default "),n("code",null,"inset"),i(" switch, simply modify the inset prop to a "),n("code",null,"false"),i(" value.")],-1),Z=n("p",null,[i("Switches can be colored by using any of the builtin colors and contextual names using the "),n("code",null,"color"),i(" prop.")],-1),ee=n("p",null,[i("Multiple "),n("code",null,"v-switch"),i("'s can share the same "),n("code",null,"v-model"),i(" by using an array.")],-1),te=n("p",null,[i("Switch labels can be defined in "),n("code",null,"label"),i(" slot - that will allow to use HTML content.")],-1),le=n("p",null,[i(" Use "),n("code",null,"false-value"),i(" and "),n("code",null,"true-value"),i(" prop to sets value for truthy and falsy state ")],-1),se=n("p",null,[n("code",null,"v-switch"),i(" can have different states such as "),n("code",null,"default"),i(", "),n("code",null,"disabled"),i(", and "),n("code",null,"loading"),i(".")],-1),me=S({__name:"switch",setup(h){return(e,o)=>{const c=W,l=$,s=z,u=E,g=P,V=I,x=A,y=T;return w(),v(C,null,{default:d(()=>[t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"Basic",code:H},{default:d(()=>[X,t(c)]),_:1},8,["code"])]),_:1}),t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"Inset",code:R},{default:d(()=>[Y,t(s)]),_:1},8,["code"])]),_:1}),t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"Colors",code:N},{default:d(()=>[Z,t(u)]),_:1},8,["code"])]),_:1}),t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"Model as array",code:G},{default:d(()=>[ee,t(g)]),_:1},8,["code"])]),_:1}),t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"Label slot",code:q},{default:d(()=>[te,t(V)]),_:1},8,["code"])]),_:1}),t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"True and False Value",code:Q},{default:d(()=>[le,t(x)]),_:1},8,["code"])]),_:1}),t(b,{cols:"12",md:"6"},{default:d(()=>[t(l,{title:"States",code:K},{default:d(()=>[se,t(y)]),_:1},8,["code"])]),_:1})]),_:1})}}});export{me as default};
