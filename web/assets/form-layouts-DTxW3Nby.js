import{_ as ce}from"./CustomRadiosWithIcon-GnUHooJw.js";import{_ as j}from"./AppSelect.vue_vue_type_script_setup_true_lang-C589kQ3i.js";import{_ as ne}from"./AppTextarea.vue_vue_type_script_setup_true_lang-DZIwtolq.js";import{_ as I}from"./AppTextField.vue_vue_type_script_setup_true_lang-AJ559BoX.js";import{d as R,r as m,o as F,p as T,i as l,h as p,g as e,l as y,V as w,j as a,aD as U,aU as pe,f as q,F as ae,s as re,aV as ue,E as $,Q as se,R as de,b3 as Ve,b4 as be,a$ as fe,cV as P,aW as Ce,n as i,t as he,k as ve,dj as K}from"./main-DEUDBe-H.js";import{b as ye,V as me}from"./VCard-V3kWiwmP.js";import{V as xe}from"./VSpacer-DrUuORmX.js";import{V as oe}from"./VCardText-CNmRcFNV.js";import{V as _,a as o}from"./VRow-vbgUqnz1.js";import{V as A}from"./VForm-Cz5XbAka.js";import{V as L}from"./VCheckbox-Bsze7koz.js";import{a as B,V as N}from"./VRadioGroup-yzwMxl0f.js";import{a as Q,b as X,c as Z,V as _e}from"./VExpansionPanel-DcvTvUzk.js";import{_ as we}from"./AppDateTimePicker.vue_vue_type_style_index_0_lang-BESs9zZy.js";import{V as ee,a as ge}from"./VTabs-9zqsxSD7.js";import{V as Fe,a as le}from"./VWindowItem-CY-ER3Is.js";import{r as M,e as ke}from"./validators-DGWQOdIw.js";import{_ as Ae}from"./AppAutocomplete.vue_vue_type_script_setup_true_lang-sRMii0WQ.js";import{_ as Te}from"./AppCardCode.vue_vue_type_style_index_0_lang-Bc0LSVr1.js";import"./VTextarea-CG_mBABI.js";/* empty css              */import"./helpers-B7KBr_JO.js";import"./vue3-perfect-scrollbar.esm-IjPXoalM.js";import"./constants-DA3FTQiC.js";(function(){try{var g=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},b=new Error().stack;b&&(g._sentryDebugIds=g._sentryDebugIds||{},g._sentryDebugIds[b]="085ce91b-6bcb-4c7b-a698-ea592aa45dd1",g._sentryDebugIdIdentifier="sentry-dbid-085ce91b-6bcb-4c7b-a698-ea592aa45dd1")}catch{}})();const S=g=>(Ve("data-v-e000a8e6"),g=g(),be(),g),Re={class:"w-100 sticky-header overflow-hidden rounded-t"},Ne={class:"d-flex align-center gap-4 flex-wrap bg-custom-background pa-6"},Ie=S(()=>p("h5",{class:"text-h5 mb-6"}," 1. Delivery Address ",-1)),Le=S(()=>p("p",{class:"text-high-emphasis text-base mb-1"}," Address Type ",-1)),Se=S(()=>p("h5",{class:"text-h5 mb-6"}," 2. Delivery Type ",-1)),Ue=S(()=>p("h5",{class:"text-h5 mb-6"}," 3. Apply Promo code ",-1)),Pe={class:"d-flex align-center gap-4"},De={class:"d-flex align-center gap-2 my-4"},Be=S(()=>p("span",null,"OR",-1)),ze=S(()=>p("h5",{class:"text-h5 mb-6"}," 4. Payment Method ",-1)),Ee=S(()=>p("p",null," Cash on delivery is a mode of payment where you make the payment after the goods/services are received. ",-1)),Me=S(()=>p("p",null,"You can pay cash or make the payment via debit/credit card directly to the delivery person.",-1)),$e=[Ee,Me],je=R({__name:"DemoFormLayoutSticky",setup(g){const b=[{title:"Standard",desc:"Delivery in 3-5 days.",value:"standard",icon:{icon:"tabler-briefcase-2",size:"32"}},{title:"Express",desc:"Delivery within 2 days.",value:"express",icon:{icon:"tabler-rocket",size:"32"}},{title:"Overnight",desc:"Delivery within a days.",value:"overnight",icon:{icon:"tabler-crown",size:"32"}}],C=[{code:"TAKEITALL",desc:"Apply this code to get 15% discount on orders above 20$."},{code:"FESTIVE10",desc:"Apply this code to get 10% discount on all orders."},{code:"MYSTERYDEAL",desc:"Apply this code to get discount between 10% - 50%."}],s=m({fullName:"",email:"",contactNumber:null,altContactNumber:null,address:"",pincode:null,Landmark:"",city:"",state:null,defaultAddress:!1,addressType:"home",deliveryType:"overnight",promoCode:"",paymentMethod:"card",cardNumber:null,cardName:"",cardExDate:"",cardCvv:""});return(u,r)=>{const h=I,n=ne,d=j,t=ce;return F(),T(me,{class:"overflow-visible"},{default:l(()=>[p("div",Re,[p("div",Ne,[e(ye,null,{default:l(()=>[y("Sticky Action Bar")]),_:1}),e(xe),p("div",null,[e(w,{variant:"tonal",class:"me-4"},{default:l(()=>[y(" Back ")]),_:1}),e(w,null,{default:l(()=>[y("Place Order")]),_:1})])])]),e(oe,null,{default:l(()=>[e(_,null,{default:l(()=>[e(o,{md:"8",cols:"12",class:"mx-auto"},{default:l(()=>[e(A,null,{default:l(()=>[Ie,e(_,null,{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).fullName,"onUpdate:modelValue":r[0]||(r[0]=c=>a(s).fullName=c),label:"Full Name",placeholder:"John Doe"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).email,"onUpdate:modelValue":r[1]||(r[1]=c=>a(s).email=c),label:"Email",placeholder:"john.doe",suffix:"@example.com"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).contactNumber,"onUpdate:modelValue":r[2]||(r[2]=c=>a(s).contactNumber=c),label:"Contact Number",placeholder:"658 123 4567",type:"number"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).altContactNumber,"onUpdate:modelValue":r[3]||(r[3]=c=>a(s).altContactNumber=c),label:"Alternate Number",placeholder:"658 123 4567",type:"number"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(n,{modelValue:a(s).address,"onUpdate:modelValue":r[4]||(r[4]=c=>a(s).address=c),label:"Address",placeholder:"1456, Mall Road",rows:"2"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).pincode,"onUpdate:modelValue":r[5]||(r[5]=c=>a(s).pincode=c),label:"Pincode",placeholder:"658468",type:"number"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).Landmark,"onUpdate:modelValue":r[6]||(r[6]=c=>a(s).Landmark=c),label:"Landmark",placeholder:"Nr. Wall Street"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{modelValue:a(s).city,"onUpdate:modelValue":r[7]||(r[7]=c=>a(s).city=c),label:"City",placeholder:"Jackson"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(d,{modelValue:a(s).state,"onUpdate:modelValue":r[8]||(r[8]=c=>a(s).state=c),label:"State",placeholder:"Select State",items:["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida"]},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(L,{modelValue:a(s).defaultAddress,"onUpdate:modelValue":r[9]||(r[9]=c=>a(s).defaultAddress=c),label:"Use this as default delivery address"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[Le,e(B,{modelValue:a(s).addressType,"onUpdate:modelValue":r[10]||(r[10]=c=>a(s).addressType=c),inline:""},{default:l(()=>[e(N,{label:"Home (All day delivery)",value:"home"}),e(N,{label:"Office (Delivery between 10 AM - 5 PM)",value:"work"})]),_:1},8,["modelValue"])]),_:1})]),_:1}),e(U,{class:"my-4"}),Se,e(t,{"selected-radio":a(s).deliveryType,"onUpdate:selectedRadio":r[11]||(r[11]=c=>a(s).deliveryType=c),"radio-content":b,"grid-column":{sm:"4",cols:"12"}},null,8,["selected-radio"]),e(U,{class:"my-4"}),Ue,p("div",Pe,[e(h,{modelValue:a(s).promoCode,"onUpdate:modelValue":r[12]||(r[12]=c=>a(s).promoCode=c),placeholder:"TAKEITALL"},null,8,["modelValue"]),e(w,null,{default:l(()=>[y("Apply")]),_:1})]),p("div",De,[e(U,{style:{"border-style":"dashed"}}),Be,e(U,{style:{"border-style":"dashed"}})]),e(pe,{class:"border rounded py-0",lines:"two"},{default:l(()=>[(F(),q(ae,null,re(C,(c,V)=>e(ue,{key:c.code,title:c.code,subtitle:c.desc,class:$(V!==0?"border-t":"")},{append:l(()=>[e(w,{variant:"tonal"},{default:l(()=>[y(" Apply ")]),_:1})]),_:2},1032,["title","subtitle","class"])),64))]),_:1}),e(U,{class:"my-4"}),ze,e(B,{modelValue:a(s).paymentMethod,"onUpdate:modelValue":r[13]||(r[13]=c=>a(s).paymentMethod=c),inline:"",class:"mb-4"},{default:l(()=>[e(N,{value:"card",label:"Credit/Debit/ATM Card"}),e(N,{value:"cash-on-delivery",label:"Cash On Delivery"})]),_:1},8,["modelValue"]),se(e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(h,{label:"Card Number",placeholder:"1356 3215 6548 7898"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(h,{label:"Name",placeholder:"John Doe"})]),_:1}),e(o,{cols:"6",md:"3"},{default:l(()=>[e(h,{label:"Exp. Date",placeholder:"MM/YY"})]),_:1}),e(o,{cols:"6",md:"3"},{default:l(()=>[e(h,{label:"CVV Code",placeholder:"654"})]),_:1})]),_:1},512),[[de,a(s).paymentMethod==="card"]]),se(p("div",null,$e,512),[[de,a(s).paymentMethod==="cash-on-delivery"]])]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}}}),qe=fe(je,[["__scopeId","data-v-e000a8e6"]]),He=p("div",{class:"w-100"},[p("div",{class:"d-flex justify-space-between"},[p("h6",{class:"text-base font-weight-medium"}," Standard 3-5 Days "),p("h6",{class:"text-base font-weight-medium"}," Free ")]),p("span",{class:"text-sm"},"Friday, 15 Nov - Monday, 18 Nov")],-1),Je=p("div",{class:"w-100"},[p("div",{class:"d-flex justify-space-between"},[p("h5",{class:"text-base font-weight-medium"}," Express "),p("h6",{class:"text-base font-weight-medium"}," $5.00 ")]),p("span",{class:"text-sm"},"Friday, 15 Nov - Sunday, 17 Nov")],-1),We=p("div",{class:"w-100"},[p("div",{class:"d-flex justify-space-between"},[p("h6",{class:"text-base font-weight-medium"}," Overnight "),p("h6",{class:"text-base font-weight-medium"}," $10.00 ")]),p("span",{class:"text-sm"},"Friday, 15 Nov - Saturday, 16 Nov")],-1),Ye={class:"me-1"},Ge=p("div",{class:"text-high-emphasis"}," Cash on Delivery is a type of payment method where the recipient make payment for the order at the time of delivery rather than in advance. ",-1),Oe={class:"d-flex gap-4"},Ke=R({__name:"DemoFormLayoutCollapsible",setup(g){const b=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii"],C=m("home"),s=m("standard"),u=m("credit-debit-card"),r=m(0),h=[{radioValue:"credit-debit-card",radioLabel:"Credit/Debit/ATM Card",icon:"tabler-credit-card"},{radioValue:"cash-on-delivery",radioLabel:"Cash On Delivery",icon:"tabler-help"}];return(n,d)=>{const t=I,c=ne,V=j;return F(),T(_e,{modelValue:a(r),"onUpdate:modelValue":d[6]||(d[6]=x=>i(r)?r.value=x:null)},{default:l(()=>[e(Q,null,{default:l(()=>[e(X,null,{default:l(()=>[y("Delivery Address")]),_:1}),e(Z,null,{default:l(()=>[e(A,{class:"pt-4 pb-2",onSubmit:P(()=>{},["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(t,{label:"Full Name",placeholder:"John Doe"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(t,{label:"Phone No",type:"number",placeholder:"+1 123 456 7890"})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(c,{label:"Address",placeholder:"1234 Main St, New York, NY 10001, USA",rows:"3"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(t,{label:"Pincode",placeholder:"123456",type:"number"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(t,{label:"Landmark",placeholder:"Near City Mall"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(t,{label:"City",placeholder:"New York"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(V,{items:b,label:"State",placeholder:"Select State"})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(Ce,{class:"mb-3"},{default:l(()=>[y(" Address Type ")]),_:1}),e(B,{modelValue:a(C),"onUpdate:modelValue":d[0]||(d[0]=x=>i(C)?C.value=x:null),inline:""},{default:l(()=>[p("div",null,[e(N,{label:"Home (All day delivery)",value:"home"}),e(N,{label:"Office (Delivery between 10 AM - 5 PM)",value:"office"})])]),_:1},8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1})]),_:1}),e(Q,null,{default:l(()=>[e(X,null,{default:l(()=>[y("Delivery Options")]),_:1}),e(Z,null,{default:l(()=>[e(B,{modelValue:a(s),"onUpdate:modelValue":d[4]||(d[4]=x=>i(s)?s.value=x:null),class:"delivery-options pt-4 pb-2"},{default:l(()=>[p("div",{class:$(["delivery-option d-flex rounded-t",a(s)==="standard"?"active":""]),onClick:d[1]||(d[1]=x=>s.value="standard")},[e(N,{inline:"",value:"standard",class:"mt-n4"}),He],2),p("div",{class:$(["delivery-option d-flex",a(s)==="express"?"active":""]),onClick:d[2]||(d[2]=x=>s.value="express")},[e(N,{inline:"",class:"mt-n4",value:"express"}),Je],2),p("div",{class:$(["delivery-option d-flex rounded-b",a(s)==="overnight"?"active":""]),onClick:d[3]||(d[3]=x=>s.value="overnight")},[e(N,{inline:"",class:"mt-n4",value:"overnight"}),We],2)]),_:1},8,["modelValue"])]),_:1})]),_:1}),e(Q,null,{default:l(()=>[e(X,null,{default:l(()=>[y("Payment Method")]),_:1}),e(Z,null,{default:l(()=>[e(_,null,{default:l(()=>[e(o,{md:"6",cols:"12"},{default:l(()=>[e(A,{class:"pt-4 pb-2"},{default:l(()=>[p("div",null,[e(B,{modelValue:a(u),"onUpdate:modelValue":d[5]||(d[5]=x=>i(u)?u.value=x:null),inline:""},{default:l(()=>[p("div",null,[(F(),q(ae,null,re(h,x=>e(N,{key:x.radioValue,value:x.radioValue},{label:l(()=>[p("span",Ye,he(x.radioLabel),1),e(ve,{size:"18",icon:x.icon},null,8,["icon"])]),_:2},1032,["value"])),64))])]),_:1},8,["modelValue"])]),a(u)==="credit-debit-card"?(F(),T(_,{key:0},{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(t,{label:"Card Number",type:"number",placeholder:"1234 5678 9012 3456"})]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(K,{label:"Name",placeholder:"john doe"})]),_:1}),e(o,{cols:"6",md:"3"},{default:l(()=>[e(K,{label:"Expiry Date",placeholder:"MM/YY"})]),_:1}),e(o,{cols:"6",md:"3"},{default:l(()=>[e(K,{label:"CVV Code",type:"number",max:"3",placeholder:"123"})]),_:1})]),_:1})):(F(),T(_,{key:1},{default:l(()=>[e(o,null,{default:l(()=>[Ge]),_:1})]),_:1}))]),_:1})]),_:1})]),_:1}),e(U,{class:"my-5"}),p("div",Oe,[e(w,null,{default:l(()=>[y("Place Order")]),_:1}),e(w,{color:"secondary",variant:"tonal"},{default:l(()=>[y(" Cancel ")]),_:1})])]),_:1})]),_:1})]),_:1},8,["modelValue"])}}}),Qe=R({__name:"DemoFormLayoutFormWithTabs",setup(g){const b=m("personal-info"),C=m(""),s=m(""),u=m(),r=m(""),h=m(),n=["USA","Canada","UK","Denmark","Germany","Iceland","Israel","Mexico"],d=["English","German","French","Spanish","Portuguese","Russian","Korean"],t=m(""),c=m(""),V=m(""),x=m(""),D=m(""),H=m(""),J=m(""),W=m(""),Y=m(""),G=m(""),O=m([]),z=m(!1),E=m(!1);return(wl,f)=>{const k=I,te=j,ie=we;return F(),q(ae,null,[e(ge,{modelValue:a(b),"onUpdate:modelValue":f[0]||(f[0]=v=>i(b)?b.value=v:null)},{default:l(()=>[e(ee,{value:"personal-info"},{default:l(()=>[y(" Personal Info ")]),_:1}),e(ee,{value:"account-details"},{default:l(()=>[y(" Account Details ")]),_:1}),e(ee,{value:"social-links"},{default:l(()=>[y(" Social Links ")]),_:1})]),_:1},8,["modelValue"]),e(me,{flat:""},{default:l(()=>[e(oe,null,{default:l(()=>[e(Fe,{modelValue:a(b),"onUpdate:modelValue":f[19]||(f[19]=v=>i(b)?b.value=v:null),class:"disable-tab-transition"},{default:l(()=>[e(le,{value:"personal-info"},{default:l(()=>[e(A,{class:"mt-2"},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{md:"6",cols:"12"},{default:l(()=>[e(k,{modelValue:a(C),"onUpdate:modelValue":f[1]||(f[1]=v=>i(C)?C.value=v:null),label:"First name",placeholder:"John"},null,8,["modelValue"])]),_:1}),e(o,{md:"6",cols:"12"},{default:l(()=>[e(k,{modelValue:a(s),"onUpdate:modelValue":f[2]||(f[2]=v=>i(s)?s.value=v:null),label:"Last name",placeholder:"Doe"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(te,{modelValue:a(u),"onUpdate:modelValue":f[3]||(f[3]=v=>i(u)?u.value=v:null),items:n,label:"Country",placeholder:"Select Country"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(te,{modelValue:a(O),"onUpdate:modelValue":f[4]||(f[4]=v=>i(O)?O.value=v:null),items:d,multiple:"",chips:"",clearable:"",label:"Language",placeholder:"Select Language"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(ie,{modelValue:a(r),"onUpdate:modelValue":f[5]||(f[5]=v=>i(r)?r.value=v:null),label:"Birth Date",placeholder:"Select Birth Date"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(h),"onUpdate:modelValue":f[6]||(f[6]=v=>i(h)?h.value=v:null),type:"number",label:"Phone No.",placeholder:"+1 123 456 7890"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1}),e(le,{value:"account-details"},{default:l(()=>[e(A,{class:"mt-2"},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(t),"onUpdate:modelValue":f[7]||(f[7]=v=>i(t)?t.value=v:null),label:"Username",placeholder:"Johndoe"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(c),"onUpdate:modelValue":f[8]||(f[8]=v=>i(c)?c.value=v:null),label:"Email",suffix:"@example.com",placeholder:"johndoe@email.com"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(V),"onUpdate:modelValue":f[9]||(f[9]=v=>i(V)?V.value=v:null),label:"Password",placeholder:"············",type:a(z)?"text":"password","append-inner-icon":a(z)?"tabler-eye-off":"tabler-eye","onClick:appendInner":f[10]||(f[10]=v=>z.value=!a(z))},null,8,["modelValue","type","append-inner-icon"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(x),"onUpdate:modelValue":f[11]||(f[11]=v=>i(x)?x.value=v:null),label:"Confirm Password",placeholder:"············",type:a(E)?"text":"password","append-inner-icon":a(E)?"tabler-eye-off":"tabler-eye","onClick:appendInner":f[12]||(f[12]=v=>E.value=!a(E))},null,8,["modelValue","type","append-inner-icon"])]),_:1})]),_:1})]),_:1})]),_:1}),e(le,{value:"social-links"},{default:l(()=>[e(A,{class:"mt-2"},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(D),"onUpdate:modelValue":f[13]||(f[13]=v=>i(D)?D.value=v:null),label:"Twitter",placeholder:"https://twitter.com/username"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(H),"onUpdate:modelValue":f[14]||(f[14]=v=>i(H)?H.value=v:null),label:"Facebook",placeholder:"https://facebook.com/username"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(J),"onUpdate:modelValue":f[15]||(f[15]=v=>i(J)?J.value=v:null),label:"Google+",placeholder:"https://plus.google.com/username"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(W),"onUpdate:modelValue":f[16]||(f[16]=v=>i(W)?W.value=v:null),label:"LinkedIn",placeholder:"https://linkedin.com/username"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(Y),"onUpdate:modelValue":f[17]||(f[17]=v=>i(Y)?Y.value=v:null),label:"Instagram",placeholder:"https://instagram.com/username"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(k,{modelValue:a(G),"onUpdate:modelValue":f[18]||(f[18]=v=>i(G)?G.value=v:null),label:"Quora",placeholder:"https://quora.com/username"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1})]),_:1},8,["modelValue"])]),_:1}),e(U),e(oe,{class:"d-flex gap-4"},{default:l(()=>[e(w,null,{default:l(()=>[y("Submit")]),_:1}),e(w,{color:"secondary",variant:"tonal"},{default:l(()=>[y(" Cancel ")]),_:1})]),_:1})]),_:1})],64)}}}),Xe=R({__name:"DemoFormLayoutFormValidation",setup(g){const b=m(""),C=m(""),s=["Item 1","Item 2","Item 3","Item 4"],u=m(),r=m(!1),h=m();return(n,d)=>{const t=I,c=j;return F(),T(A,{ref_key:"form",ref:h,"lazy-validation":""},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(t,{modelValue:a(b),"onUpdate:modelValue":d[0]||(d[0]=V=>i(b)?b.value=V:null),rules:["requiredValidator"in n?n.requiredValidator:a(M)],label:"Name",placeholder:"John Doe",required:""},null,8,["modelValue","rules"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(t,{modelValue:a(C),"onUpdate:modelValue":d[1]||(d[1]=V=>i(C)?C.value=V:null),rules:["emailValidator"in n?n.emailValidator:a(ke),"requiredValidator"in n?n.requiredValidator:a(M)],label:"E-mail",placeholder:"johndoe@email.com",required:""},null,8,["modelValue","rules"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(c,{modelValue:a(u),"onUpdate:modelValue":d[2]||(d[2]=V=>i(u)?u.value=V:null),items:s,rules:["requiredValidator"in n?n.requiredValidator:a(M)],placeholder:"Select an Item",label:"Item",name:"select",require:""},null,8,["modelValue","rules"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(L,{modelValue:a(r),"onUpdate:modelValue":d[3]||(d[3]=V=>i(r)?r.value=V:null),rules:["requiredValidator"in n?n.requiredValidator:a(M)],label:"Do you agree?",required:""},null,8,["modelValue","rules"])]),_:1}),e(o,{cols:"12",class:"d-flex flex-wrap gap-4"},{default:l(()=>[e(w,{color:"success",onClick:d[4]||(d[4]=V=>{var x;return(x=a(h))==null?void 0:x.validate()})},{default:l(()=>[y(" Validate ")]),_:1}),e(w,{color:"error",onClick:d[5]||(d[5]=V=>{var x;return(x=a(h))==null?void 0:x.reset()})},{default:l(()=>[y(" Reset Form ")]),_:1}),e(w,{color:"warning",onClick:d[6]||(d[6]=V=>{var x;return(x=a(h))==null?void 0:x.resetValidation()})},{default:l(()=>[y(" Reset Validation ")]),_:1})]),_:1})]),_:1})]),_:1},512)}}}),Ze=R({__name:"DemoFormLayoutFormHint",setup(g){const b=m(""),C=m(""),s=m(),u=m(!1),r=["foo","bar","fizz","buzz"],h=m([]);return(n,d)=>{const t=I,c=Ae;return F(),T(A,{onSubmit:P(()=>{},["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(t,{modelValue:a(b),"onUpdate:modelValue":d[0]||(d[0]=V=>i(b)?b.value=V:null),label:"Username",placeholder:"Johndoe"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(t,{modelValue:a(C),"onUpdate:modelValue":d[1]||(d[1]=V=>i(C)?C.value=V:null),label:"Email",type:"email",placeholder:"johndoe@email.com"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(t,{modelValue:a(s),"onUpdate:modelValue":d[2]||(d[2]=V=>i(s)?s.value=V:null),label:"Password",autocomplete:"on",type:"password","persistent-hint":"",placeholder:"············",hint:"Your password must be 8-20 characters long."},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(c,{modelValue:a(h),"onUpdate:modelValue":d[3]||(d[3]=V=>i(h)?h.value=V:null),items:r,chips:"",multiple:"",label:"Autocomplete",placeholder:"Select"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(L,{modelValue:a(u),"onUpdate:modelValue":d[4]||(d[4]=V=>i(u)?u.value=V:null),label:"Remember me"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",class:"d-flex gap-4"},{default:l(()=>[e(w,{type:"submit"},{default:l(()=>[y(" Submit ")]),_:1}),e(w,{color:"secondary",type:"reset",variant:"tonal"},{default:l(()=>[y(" Reset ")]),_:1})]),_:1})]),_:1})]),_:1})}}}),el=R({__name:"DemoFormLayoutMultipleColumn",setup(g){const b=m(""),C=m(""),s=m(""),u=m(""),r=m(""),h=m(""),n=m(!1);return(d,t)=>{const c=I;return F(),T(A,{onSubmit:P(()=>{},["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(c,{modelValue:a(b),"onUpdate:modelValue":t[0]||(t[0]=V=>i(b)?b.value=V:null),label:"First Name",placeholder:"John"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(c,{modelValue:a(C),"onUpdate:modelValue":t[1]||(t[1]=V=>i(C)?C.value=V:null),label:"Last Name",placeholder:"Doe"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(c,{modelValue:a(h),"onUpdate:modelValue":t[2]||(t[2]=V=>i(h)?h.value=V:null),label:"Email",placeholder:"johndoe@email.com"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(c,{modelValue:a(s),"onUpdate:modelValue":t[3]||(t[3]=V=>i(s)?s.value=V:null),label:"City",placeholder:"New York"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(c,{modelValue:a(u),"onUpdate:modelValue":t[4]||(t[4]=V=>i(u)?u.value=V:null),label:"Country",placeholder:"United States"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(c,{modelValue:a(r),"onUpdate:modelValue":t[5]||(t[5]=V=>i(r)?r.value=V:null),label:"Company",placeholder:"Pixinvent"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(L,{modelValue:a(n),"onUpdate:modelValue":t[6]||(t[6]=V=>i(n)?n.value=V:null),label:"Remember me"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",class:"d-flex gap-4"},{default:l(()=>[e(w,{type:"submit"},{default:l(()=>[y(" Submit ")]),_:1}),e(w,{type:"reset",color:"secondary",variant:"tonal"},{default:l(()=>[y(" Reset ")]),_:1})]),_:1})]),_:1})]),_:1})}}}),ll=R({__name:"DemoFormLayoutVerticalFormWithIcons",setup(g){const b=m(""),C=m(""),s=m(),u=m(),r=m(!1);return(h,n)=>{const d=I;return F(),T(A,{onSubmit:P(t=>({}),["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(b),"onUpdate:modelValue":n[0]||(n[0]=t=>i(b)?b.value=t:null),"prepend-inner-icon":"tabler-user",label:"First Name",placeholder:"John"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(C),"onUpdate:modelValue":n[1]||(n[1]=t=>i(C)?C.value=t:null),"prepend-inner-icon":"tabler-mail",label:"Email",type:"email",placeholder:"johndoe@example.com"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(s),"onUpdate:modelValue":n[2]||(n[2]=t=>i(s)?s.value=t:null),"prepend-inner-icon":"tabler-device-mobile",label:"Mobile",placeholder:"+1 123 456 7890",type:"number"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(u),"onUpdate:modelValue":n[3]||(n[3]=t=>i(u)?u.value=t:null),"prepend-inner-icon":"tabler-lock",label:"Password",autocomplete:"on",type:"password",placeholder:"············"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(L,{modelValue:a(r),"onUpdate:modelValue":n[4]||(n[4]=t=>i(r)?r.value=t:null),label:"Remember me"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(w,{type:"submit",class:"me-2"},{default:l(()=>[y(" Submit ")]),_:1}),e(w,{color:"secondary",type:"reset",variant:"tonal"},{default:l(()=>[y(" Reset ")]),_:1})]),_:1})]),_:1})]),_:1})}}}),ol=R({__name:"DemoFormLayoutVerticalForm",setup(g){const b=m(""),C=m(""),s=m(),u=m(),r=m(!1);return(h,n)=>{const d=I;return F(),T(A,{onSubmit:P(()=>{},["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(b),"onUpdate:modelValue":n[0]||(n[0]=t=>i(b)?b.value=t:null),label:"First Name",placeholder:"John"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(C),"onUpdate:modelValue":n[1]||(n[1]=t=>i(C)?C.value=t:null),label:"Email",type:"email",placeholder:"johndoe@example.com"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(s),"onUpdate:modelValue":n[2]||(n[2]=t=>i(s)?s.value=t:null),label:"Mobile",placeholder:"+1 123 456 7890",type:"number"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(d,{modelValue:a(u),"onUpdate:modelValue":n[3]||(n[3]=t=>i(u)?u.value=t:null),label:"Password",autocomplete:"on",type:"password",placeholder:"············"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(L,{modelValue:a(r),"onUpdate:modelValue":n[4]||(n[4]=t=>i(r)?r.value=t:null),label:"Remember me"},null,8,["modelValue"])]),_:1}),e(o,{cols:"12",class:"d-flex gap-4"},{default:l(()=>[e(w,{type:"submit"},{default:l(()=>[y(" Submit ")]),_:1}),e(w,{type:"reset",color:"secondary",variant:"tonal"},{default:l(()=>[y(" Reset ")]),_:1})]),_:1})]),_:1})]),_:1})}}}),al=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"firstNameHorizontalIcons"},"First Name",-1),tl=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"emailHorizontalIcons"},"Email",-1),sl=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"mobileHorizontalIcons"},"Mobile",-1),dl=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"passwordHorizontalIcons"},"Password",-1),nl=R({__name:"DemoFormLayoutHorizontalFormWithIcons",setup(g){const b=m(""),C=m(""),s=m(),u=m(),r=m(!1);return(h,n)=>{const d=I;return F(),T(A,{onSubmit:P(()=>{},["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[al]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"firstNameHorizontalIcons",modelValue:a(b),"onUpdate:modelValue":n[0]||(n[0]=t=>i(b)?b.value=t:null),"prepend-inner-icon":"tabler-user",placeholder:"John","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[tl]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"emailHorizontalIcons",modelValue:a(C),"onUpdate:modelValue":n[1]||(n[1]=t=>i(C)?C.value=t:null),"prepend-inner-icon":"tabler-mail",placeholder:"johndoe@email.com","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[sl]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"mobileHorizontalIcons",modelValue:a(s),"onUpdate:modelValue":n[2]||(n[2]=t=>i(s)?s.value=t:null),type:"number","prepend-inner-icon":"tabler-device-mobile",placeholder:"+1 123 456 7890","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[dl]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"passwordHorizontalIcons",modelValue:a(u),"onUpdate:modelValue":n[3]||(n[3]=t=>i(u)?u.value=t:null),"prepend-inner-icon":"tabler-lock",autocomplete:"on",type:"password",placeholder:"············","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{"offset-md":"3",cols:"12",md:"9",class:"px-2"},{default:l(()=>[e(L,{modelValue:a(r),"onUpdate:modelValue":n[4]||(n[4]=t=>i(r)?r.value=t:null),label:"Remember me"},null,8,["modelValue"])]),_:1}),e(o,{"offset-md":"3",cols:"12",md:"9",class:"d-flex gap-4"},{default:l(()=>[e(w,{type:"submit"},{default:l(()=>[y(" Submit ")]),_:1}),e(w,{color:"secondary",type:"reset",variant:"tonal"},{default:l(()=>[y(" Reset ")]),_:1})]),_:1})]),_:1})]),_:1})}}}),rl=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"firstName"},"First Name",-1),ml=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"email"},"Email",-1),il=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"mobile"},"Mobile",-1),cl=p("label",{class:"v-label text-body-2 text-high-emphasis",for:"password"},"Password",-1),pl=R({__name:"DemoFormLayoutHorizontalForm",setup(g){const b=m(""),C=m(""),s=m(),u=m(),r=m(!1);return(h,n)=>{const d=I;return F(),T(A,{onSubmit:P(()=>{},["prevent"])},{default:l(()=>[e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[rl]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"firstName",modelValue:a(b),"onUpdate:modelValue":n[0]||(n[0]=t=>i(b)?b.value=t:null),placeholder:"John","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[ml]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"email",modelValue:a(C),"onUpdate:modelValue":n[1]||(n[1]=t=>i(C)?C.value=t:null),placeholder:"johndoe@email.com","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[il]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"mobile",modelValue:a(s),"onUpdate:modelValue":n[2]||(n[2]=t=>i(s)?s.value=t:null),type:"number",placeholder:"+1 123 456 7890","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(_,{"no-gutters":""},{default:l(()=>[e(o,{cols:"12",md:"3",class:"d-flex align-items-center"},{default:l(()=>[cl]),_:1}),e(o,{cols:"12",md:"9"},{default:l(()=>[e(d,{id:"password",modelValue:a(u),"onUpdate:modelValue":n[3]||(n[3]=t=>i(u)?u.value=t:null),autocomplete:"on",type:"password",placeholder:"············","persistent-placeholder":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(o,{"offset-md":"3",cols:"12",md:"9",class:"px-2"},{default:l(()=>[e(L,{modelValue:a(r),"onUpdate:modelValue":n[4]||(n[4]=t=>i(r)?r.value=t:null),label:"Remember me"},null,8,["modelValue"])]),_:1}),e(o,{"offset-md":"3",cols:"12",md:"9",class:"d-flex gap-4"},{default:l(()=>[e(w,{type:"submit"},{default:l(()=>[y(" Submit ")]),_:1}),e(w,{color:"secondary",variant:"tonal",type:"reset"},{default:l(()=>[y(" Reset ")]),_:1})]),_:1})]),_:1})]),_:1})}}}),ul={ts:`<script lang="ts" setup>
const username = ref('')
const email = ref('')
const password = ref<string>()
const checkbox = ref(false)
const items = ['foo', 'bar', 'fizz', 'buzz'] as const
const values = ref<typeof items[number][]>([])
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <VCol cols="12">
        <!-- 👉 Username -->
        <AppTextField
          v-model="username"
          label="Username"
          placeholder="Johndoe"
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Email -->
        <AppTextField
          v-model="email"
          label="Email"
          type="email"
          placeholder="johndoe@email.com"
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Password -->
        <AppTextField
          v-model="password"
          label="Password"
          autocomplete="on"
          type="password"
          persistent-hint
          placeholder="············"
          hint="Your password must be 8-20 characters long."
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Autocomplete -->
        <AppAutocomplete
          v-model="values"
          :items="items"
          chips
          multiple
          label="Autocomplete"
          placeholder="Select"
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Checkbox -->
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex gap-4"
      >
        <!-- 👉 submit and reset button -->
        <VBtn type="submit">
          Submit
        </VBtn>

        <VBtn
          color="secondary"
          type="reset"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const username = ref('')
const email = ref('')
const password = ref()
const checkbox = ref(false)

const items = [
  'foo',
  'bar',
  'fizz',
  'buzz',
]

const values = ref([])
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <VCol cols="12">
        <!-- 👉 Username -->
        <AppTextField
          v-model="username"
          label="Username"
          placeholder="Johndoe"
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Email -->
        <AppTextField
          v-model="email"
          label="Email"
          type="email"
          placeholder="johndoe@email.com"
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Password -->
        <AppTextField
          v-model="password"
          label="Password"
          autocomplete="on"
          type="password"
          persistent-hint
          placeholder="············"
          hint="Your password must be 8-20 characters long."
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Autocomplete -->
        <AppAutocomplete
          v-model="values"
          :items="items"
          chips
          multiple
          label="Autocomplete"
          placeholder="Select"
        />
      </VCol>

      <VCol cols="12">
        <!-- 👉 Checkbox -->
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex gap-4"
      >
        <!-- 👉 submit and reset button -->
        <VBtn type="submit">
          Submit
        </VBtn>

        <VBtn
          color="secondary"
          type="reset"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},Vl={ts:`<script lang="ts" setup>
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import type { VForm } from 'vuetify/components/VForm'

const name = ref('')
const email = ref('')
const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'] as const
const select = ref<typeof items[number]>()
const checkbox = ref(false)
const form = ref<VForm>()
<\/script>

<template>
  <VForm
    ref="form"
    lazy-validation
  >
    <VRow>
      <VCol cols="12">
        <AppTextField
          v-model="name"
          :rules="[requiredValidator]"
          label="Name"
          placeholder="John Doe"
          required
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="email"
          :rules="[emailValidator, requiredValidator]"
          label="E-mail"
          placeholder="johndoe@email.com"
          required
        />
      </VCol>

      <VCol cols="12">
        <AppSelect
          v-model="select"
          :items="items"
          :rules="[requiredValidator]"
          placeholder="Select an Item"
          label="Item"
          name="select"
          require
        />
      </VCol>

      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          :rules="[requiredValidator]"
          label="Do you agree?"
          required
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex flex-wrap gap-4"
      >
        <VBtn
          color="success"
          @click="form?.validate()"
        >
          Validate
        </VBtn>

        <VBtn
          color="error"
          @click="form?.reset()"
        >
          Reset Form
        </VBtn>

        <VBtn
          color="warning"
          @click="form?.resetValidation()"
        >
          Reset Validation
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const name = ref('')
const email = ref('')

const items = [
  'Item 1',
  'Item 2',
  'Item 3',
  'Item 4',
]

const select = ref()
const checkbox = ref(false)
const form = ref()
<\/script>

<template>
  <VForm
    ref="form"
    lazy-validation
  >
    <VRow>
      <VCol cols="12">
        <AppTextField
          v-model="name"
          :rules="[requiredValidator]"
          label="Name"
          placeholder="John Doe"
          required
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="email"
          :rules="[emailValidator, requiredValidator]"
          label="E-mail"
          placeholder="johndoe@email.com"
          required
        />
      </VCol>

      <VCol cols="12">
        <AppSelect
          v-model="select"
          :items="items"
          :rules="[requiredValidator]"
          placeholder="Select an Item"
          label="Item"
          name="select"
          require
        />
      </VCol>

      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          :rules="[requiredValidator]"
          label="Do you agree?"
          required
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex flex-wrap gap-4"
      >
        <VBtn
          color="success"
          @click="form?.validate()"
        >
          Validate
        </VBtn>

        <VBtn
          color="error"
          @click="form?.reset()"
        >
          Reset Form
        </VBtn>

        <VBtn
          color="warning"
          @click="form?.resetValidation()"
        >
          Reset Validation
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},bl={ts:`<script lang="ts" setup>
const tab = ref('personal-info')
const firstName = ref('')
const lastName = ref('')
const country = ref()
const birthDate = ref('')
const phoneNo = ref<number>()
const countryList = ['USA', 'Canada', 'UK', 'Denmark', 'Germany', 'Iceland', 'Israel', 'Mexico']
const languageList = ['English', 'German', 'French', 'Spanish', 'Portuguese', 'Russian', 'Korean'] as const
const username = ref('')
const email = ref('')
const password = ref('')
const cPassword = ref('')
const twitterLink = ref('')
const facebookLink = ref('')
const googlePlusLink = ref('')
const linkedInLink = ref('')
const instagramLink = ref('')
const quoraLink = ref('')
const languages = ref<typeof languageList[number][]>([])
const isPasswordVisible = ref(false)
const isCPasswordVisible = ref(false)
<\/script>

<template>
  <VTabs v-model="tab">
    <VTab value="personal-info">
      Personal Info
    </VTab>
    <VTab value="account-details">
      Account Details
    </VTab>
    <VTab value="social-links">
      Social Links
    </VTab>
  </VTabs>

  <VCard flat>
    <VCardText>
      <VWindow
        v-model="tab"
        class="disable-tab-transition"
      >
        <VWindowItem value="personal-info">
          <VForm class="mt-2">
            <VRow>
              <VCol
                md="6"
                cols="12"
              >
                <AppTextField
                  v-model="firstName"
                  label="First name"
                  placeholder="John"
                />
              </VCol>

              <VCol
                md="6"
                cols="12"
              >
                <AppTextField
                  v-model="lastName"
                  label="Last name"
                  placeholder="Doe"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppSelect
                  v-model="country"
                  :items="countryList"
                  label="Country"
                  placeholder="Select Country"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppSelect
                  v-model="languages"
                  :items="languageList"
                  multiple
                  chips
                  clearable
                  label="Language"
                  placeholder="Select Language"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppDateTimePicker
                  v-model="birthDate"
                  label="Birth Date"
                  placeholder="Select Birth Date"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="phoneNo"
                  type="number"
                  label="Phone No."
                  placeholder="+1 123 456 7890"
                />
              </VCol>
            </VRow>
          </VForm>
        </VWindowItem>

        <VWindowItem value="account-details">
          <VForm class="mt-2">
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="username"
                  label="Username"
                  placeholder="Johndoe"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="email"
                  label="Email"
                  suffix="@example.com"
                  placeholder="johndoe@email.com"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="password"
                  label="Password"
                  placeholder="············"
                  :type="isPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isPasswordVisible ? 'tabler-eye-off' : 'tabler-eye'"
                  @click:append-inner="isPasswordVisible = !isPasswordVisible"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="cPassword"
                  label="Confirm Password"
                  placeholder="············"
                  :type="isCPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isCPasswordVisible ? 'tabler-eye-off' : 'tabler-eye'"
                  @click:append-inner="isCPasswordVisible = !isCPasswordVisible"
                />
              </VCol>
            </VRow>
          </VForm>
        </VWindowItem>

        <VWindowItem value="social-links">
          <VForm class="mt-2">
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="twitterLink"
                  label="Twitter"
                  placeholder="https://twitter.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="facebookLink"
                  label="Facebook"
                  placeholder="https://facebook.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="googlePlusLink"
                  label="Google+"
                  placeholder="https://plus.google.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="linkedInLink"
                  label="LinkedIn"
                  placeholder="https://linkedin.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="instagramLink"
                  label="Instagram"
                  placeholder="https://instagram.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="quoraLink"
                  label="Quora"
                  placeholder="https://quora.com/username"
                />
              </VCol>
            </VRow>
          </VForm>
        </VWindowItem>
      </VWindow>
    </VCardText>

    <VDivider />

    <VCardText class="d-flex gap-4">
      <VBtn>Submit</VBtn>
      <VBtn
        color="secondary"
        variant="tonal"
      >
        Cancel
      </VBtn>
    </VCardText>
  </VCard>
</template>
`,js:`<script setup>
const tab = ref('personal-info')
const firstName = ref('')
const lastName = ref('')
const country = ref()
const birthDate = ref('')
const phoneNo = ref()

const countryList = [
  'USA',
  'Canada',
  'UK',
  'Denmark',
  'Germany',
  'Iceland',
  'Israel',
  'Mexico',
]

const languageList = [
  'English',
  'German',
  'French',
  'Spanish',
  'Portuguese',
  'Russian',
  'Korean',
]

const username = ref('')
const email = ref('')
const password = ref('')
const cPassword = ref('')
const twitterLink = ref('')
const facebookLink = ref('')
const googlePlusLink = ref('')
const linkedInLink = ref('')
const instagramLink = ref('')
const quoraLink = ref('')
const languages = ref([])
const isPasswordVisible = ref(false)
const isCPasswordVisible = ref(false)
<\/script>

<template>
  <VTabs v-model="tab">
    <VTab value="personal-info">
      Personal Info
    </VTab>
    <VTab value="account-details">
      Account Details
    </VTab>
    <VTab value="social-links">
      Social Links
    </VTab>
  </VTabs>

  <VCard flat>
    <VCardText>
      <VWindow
        v-model="tab"
        class="disable-tab-transition"
      >
        <VWindowItem value="personal-info">
          <VForm class="mt-2">
            <VRow>
              <VCol
                md="6"
                cols="12"
              >
                <AppTextField
                  v-model="firstName"
                  label="First name"
                  placeholder="John"
                />
              </VCol>

              <VCol
                md="6"
                cols="12"
              >
                <AppTextField
                  v-model="lastName"
                  label="Last name"
                  placeholder="Doe"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppSelect
                  v-model="country"
                  :items="countryList"
                  label="Country"
                  placeholder="Select Country"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppSelect
                  v-model="languages"
                  :items="languageList"
                  multiple
                  chips
                  clearable
                  label="Language"
                  placeholder="Select Language"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppDateTimePicker
                  v-model="birthDate"
                  label="Birth Date"
                  placeholder="Select Birth Date"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="phoneNo"
                  type="number"
                  label="Phone No."
                  placeholder="+1 123 456 7890"
                />
              </VCol>
            </VRow>
          </VForm>
        </VWindowItem>

        <VWindowItem value="account-details">
          <VForm class="mt-2">
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="username"
                  label="Username"
                  placeholder="Johndoe"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="email"
                  label="Email"
                  suffix="@example.com"
                  placeholder="johndoe@email.com"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="password"
                  label="Password"
                  placeholder="············"
                  :type="isPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isPasswordVisible ? 'tabler-eye-off' : 'tabler-eye'"
                  @click:append-inner="isPasswordVisible = !isPasswordVisible"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="cPassword"
                  label="Confirm Password"
                  placeholder="············"
                  :type="isCPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isCPasswordVisible ? 'tabler-eye-off' : 'tabler-eye'"
                  @click:append-inner="isCPasswordVisible = !isCPasswordVisible"
                />
              </VCol>
            </VRow>
          </VForm>
        </VWindowItem>

        <VWindowItem value="social-links">
          <VForm class="mt-2">
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="twitterLink"
                  label="Twitter"
                  placeholder="https://twitter.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="facebookLink"
                  label="Facebook"
                  placeholder="https://facebook.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="googlePlusLink"
                  label="Google+"
                  placeholder="https://plus.google.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="linkedInLink"
                  label="LinkedIn"
                  placeholder="https://linkedin.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="instagramLink"
                  label="Instagram"
                  placeholder="https://instagram.com/username"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <AppTextField
                  v-model="quoraLink"
                  label="Quora"
                  placeholder="https://quora.com/username"
                />
              </VCol>
            </VRow>
          </VForm>
        </VWindowItem>
      </VWindow>
    </VCardText>

    <VDivider />

    <VCardText class="d-flex gap-4">
      <VBtn>Submit</VBtn>
      <VBtn
        color="secondary"
        variant="tonal"
      >
        Cancel
      </VBtn>
    </VCardText>
  </VCard>
</template>
`},fl={ts:`<script lang="ts" setup>
const firstName = ref('')
const email = ref('')
const mobile = ref<number>()
const password = ref<string>()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 First Name -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="firstName"
            >First Name</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="firstName"
              v-model="firstName"
              placeholder="John"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 Email -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="email"
            >Email</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="email"
              v-model="email"
              placeholder="johndoe@email.com"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 Mobile -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="mobile"
            >Mobile</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="mobile"
              v-model="mobile"
              type="number"
              placeholder="+1 123 456 7890"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 Password -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="password"
            >Password</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="password"
              v-model="password"
              autocomplete="on"
              type="password"
              placeholder="············"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Remember me -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="px-2"
      >
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <!-- 👉 submit and reset button -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>
        <VBtn
          color="secondary"
          variant="tonal"
          type="reset"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const firstName = ref('')
const email = ref('')
const mobile = ref()
const password = ref()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 First Name -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="firstName"
            >First Name</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="firstName"
              v-model="firstName"
              placeholder="John"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 Email -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="email"
            >Email</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="email"
              v-model="email"
              placeholder="johndoe@email.com"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 Mobile -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="mobile"
            >Mobile</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="mobile"
              v-model="mobile"
              type="number"
              placeholder="+1 123 456 7890"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <VCol cols="12">
        <VRow no-gutters>
          <!-- 👉 Password -->
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="password"
            >Password</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="password"
              v-model="password"
              autocomplete="on"
              type="password"
              placeholder="············"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Remember me -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="px-2"
      >
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <!-- 👉 submit and reset button -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>
        <VBtn
          color="secondary"
          variant="tonal"
          type="reset"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},Cl={ts:`<script lang="ts" setup>
const firstName = ref('')
const email = ref('')
const mobile = ref<number>()
const password = ref<string>()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <!-- 👉 First Name -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="firstNameHorizontalIcons"
            >First Name</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="firstNameHorizontalIcons"
              v-model="firstName"
              prepend-inner-icon="tabler-user"
              placeholder="John"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Email -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="emailHorizontalIcons"
            >Email</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="emailHorizontalIcons"
              v-model="email"
              prepend-inner-icon="tabler-mail"
              placeholder="johndoe@email.com"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Mobile -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="mobileHorizontalIcons"
            >Mobile</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="mobileHorizontalIcons"
              v-model="mobile"
              type="number"
              prepend-inner-icon="tabler-device-mobile"
              placeholder="+1 123 456 7890"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Password -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="passwordHorizontalIcons"
            >Password</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="passwordHorizontalIcons"
              v-model="password"
              prepend-inner-icon="tabler-lock"
              autocomplete="on"
              type="password"
              placeholder="············"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Checkbox -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="px-2"
      >
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <!-- 👉 submit and reset button -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>
        <VBtn
          color="secondary"
          type="reset"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const firstName = ref('')
const email = ref('')
const mobile = ref()
const password = ref()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <!-- 👉 First Name -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="firstNameHorizontalIcons"
            >First Name</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="firstNameHorizontalIcons"
              v-model="firstName"
              prepend-inner-icon="tabler-user"
              placeholder="John"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Email -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="emailHorizontalIcons"
            >Email</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="emailHorizontalIcons"
              v-model="email"
              prepend-inner-icon="tabler-mail"
              placeholder="johndoe@email.com"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Mobile -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="mobileHorizontalIcons"
            >Mobile</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="mobileHorizontalIcons"
              v-model="mobile"
              type="number"
              prepend-inner-icon="tabler-device-mobile"
              placeholder="+1 123 456 7890"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Password -->
      <VCol cols="12">
        <VRow no-gutters>
          <VCol
            cols="12"
            md="3"
            class="d-flex align-items-center"
          >
            <label
              class="v-label text-body-2 text-high-emphasis"
              for="passwordHorizontalIcons"
            >Password</label>
          </VCol>

          <VCol
            cols="12"
            md="9"
          >
            <AppTextField
              id="passwordHorizontalIcons"
              v-model="password"
              prepend-inner-icon="tabler-lock"
              autocomplete="on"
              type="password"
              placeholder="············"
              persistent-placeholder
            />
          </VCol>
        </VRow>
      </VCol>

      <!-- 👉 Checkbox -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="px-2"
      >
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <!-- 👉 submit and reset button -->
      <VCol
        offset-md="3"
        cols="12"
        md="9"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>
        <VBtn
          color="secondary"
          type="reset"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},hl={ts:`<script lang="ts" setup>
const firstName = ref('')
const lastName = ref('')
const city = ref('')
const country = ref('')
const company = ref('')
const email = ref('')
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <!-- 👉 First Name -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="firstName"
          label="First Name"
          placeholder="John"
        />
      </VCol>

      <!-- 👉 Last Name -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="lastName"
          label="Last Name"
          placeholder="Doe"
        />
      </VCol>

      <!-- 👉 Email -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="email"
          label="Email"
          placeholder="johndoe@email.com"
        />
      </VCol>

      <!-- 👉 City -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="city"
          label="City"
          placeholder="New York"
        />
      </VCol>

      <!-- 👉 Country -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="country"
          label="Country"
          placeholder="United States"
        />
      </VCol>

      <!-- 👉 Company -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="company"
          label="Company"
          placeholder="Pixinvent"
        />
      </VCol>

      <!-- 👉 Remember me -->
      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>

        <VBtn
          type="reset"
          color="secondary"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const firstName = ref('')
const lastName = ref('')
const city = ref('')
const country = ref('')
const company = ref('')
const email = ref('')
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <!-- 👉 First Name -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="firstName"
          label="First Name"
          placeholder="John"
        />
      </VCol>

      <!-- 👉 Last Name -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="lastName"
          label="Last Name"
          placeholder="Doe"
        />
      </VCol>

      <!-- 👉 Email -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="email"
          label="Email"
          placeholder="johndoe@email.com"
        />
      </VCol>

      <!-- 👉 City -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="city"
          label="City"
          placeholder="New York"
        />
      </VCol>

      <!-- 👉 Country -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="country"
          label="Country"
          placeholder="United States"
        />
      </VCol>

      <!-- 👉 Company -->
      <VCol
        cols="12"
        md="6"
      >
        <AppTextField
          v-model="company"
          label="Company"
          placeholder="Pixinvent"
        />
      </VCol>

      <!-- 👉 Remember me -->
      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>

        <VBtn
          type="reset"
          color="secondary"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},vl={ts:`<script lang="ts" setup>
const firstName = ref('')
const email = ref('')
const mobile = ref<number>()
const password = ref<string>()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <VCol cols="12">
        <AppTextField
          v-model="firstName"
          label="First Name"
          placeholder="John"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="email"
          label="Email"
          type="email"
          placeholder="johndoe@example.com"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="mobile"
          label="Mobile"
          placeholder="+1 123 456 7890"
          type="number"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="password"
          label="Password"
          autocomplete="on"
          type="password"
          placeholder="············"
        />
      </VCol>

      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>

        <VBtn
          type="reset"
          color="secondary"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const firstName = ref('')
const email = ref('')
const mobile = ref()
const password = ref()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="() => {}">
    <VRow>
      <VCol cols="12">
        <AppTextField
          v-model="firstName"
          label="First Name"
          placeholder="John"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="email"
          label="Email"
          type="email"
          placeholder="johndoe@example.com"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="mobile"
          label="Mobile"
          placeholder="+1 123 456 7890"
          type="number"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="password"
          label="Password"
          autocomplete="on"
          type="password"
          placeholder="············"
        />
      </VCol>

      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol
        cols="12"
        class="d-flex gap-4"
      >
        <VBtn type="submit">
          Submit
        </VBtn>

        <VBtn
          type="reset"
          color="secondary"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},yl={ts:`<script lang="ts" setup>
const firstName = ref('')
const email = ref('')
const mobile = ref<number>()
const password = ref<string>()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="{}">
    <VRow>
      <VCol cols="12">
        <AppTextField
          v-model="firstName"
          prepend-inner-icon="tabler-user"
          label="First Name"
          placeholder="John"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="email"
          prepend-inner-icon="tabler-mail"
          label="Email"
          type="email"
          placeholder="johndoe@example.com"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="mobile"
          prepend-inner-icon="tabler-device-mobile"
          label="Mobile"
          placeholder="+1 123 456 7890"
          type="number"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="password"
          prepend-inner-icon="tabler-lock"
          label="Password"
          autocomplete="on"
          type="password"
          placeholder="············"
        />
      </VCol>

      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol cols="12">
        <VBtn
          type="submit"
          class="me-2"
        >
          Submit
        </VBtn>

        <VBtn
          color="secondary"
          type="reset"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`,js:`<script setup>
const firstName = ref('')
const email = ref('')
const mobile = ref()
const password = ref()
const checkbox = ref(false)
<\/script>

<template>
  <VForm @submit.prevent="{}">
    <VRow>
      <VCol cols="12">
        <AppTextField
          v-model="firstName"
          prepend-inner-icon="tabler-user"
          label="First Name"
          placeholder="John"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="email"
          prepend-inner-icon="tabler-mail"
          label="Email"
          type="email"
          placeholder="johndoe@example.com"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="mobile"
          prepend-inner-icon="tabler-device-mobile"
          label="Mobile"
          placeholder="+1 123 456 7890"
          type="number"
        />
      </VCol>

      <VCol cols="12">
        <AppTextField
          v-model="password"
          prepend-inner-icon="tabler-lock"
          label="Password"
          autocomplete="on"
          type="password"
          placeholder="············"
        />
      </VCol>

      <VCol cols="12">
        <VCheckbox
          v-model="checkbox"
          label="Remember me"
        />
      </VCol>

      <VCol cols="12">
        <VBtn
          type="submit"
          class="me-2"
        >
          Submit
        </VBtn>

        <VBtn
          color="secondary"
          type="reset"
          variant="tonal"
        >
          Reset
        </VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
`},xl=p("h6",{class:"text-h6 mb-6"}," Collapsible Section ",-1),_l=p("h6",{class:"text-h6 mb-6"}," Sticky Section ",-1),Gl=R({__name:"form-layouts",setup(g){return(b,C)=>{const s=pl,u=Te,r=nl,h=ol,n=ll,d=el,t=Ze,c=Xe,V=Qe,x=Ke,D=qe;return F(),q("div",null,[e(_,null,{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(u,{title:"Horizontal Form",code:fl},{default:l(()=>[e(s)]),_:1},8,["code"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(u,{title:"Horizontal Form with Icons",code:Cl},{default:l(()=>[e(r)]),_:1},8,["code"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(u,{title:"Vertical Form",code:vl},{default:l(()=>[e(h)]),_:1},8,["code"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(u,{title:"Vertical Form with Icons",code:yl},{default:l(()=>[e(n)]),_:1},8,["code"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[e(u,{title:"Multiple Column",code:hl},{default:l(()=>[e(d)]),_:1},8,["code"])]),_:1})]),_:1}),e(_,{class:"match-height my-3"},{default:l(()=>[e(o,{cols:"12",md:"6"},{default:l(()=>[e(u,{title:"Form Hint",code:ul},{default:l(()=>[e(t)]),_:1},8,["code"])]),_:1}),e(o,{cols:"12",md:"6"},{default:l(()=>[e(u,{title:"Form Validation",code:Vl},{default:l(()=>[e(c)]),_:1},8,["code"])]),_:1})]),_:1}),e(_,null,{default:l(()=>[e(o,{cols:"12"},{default:l(()=>[e(u,{title:"Form with Tabs","no-padding":"",code:bl},{default:l(()=>[e(V)]),_:1},8,["code"])]),_:1}),e(o,{cols:"12"},{default:l(()=>[xl,e(x)]),_:1}),e(o,{cols:"12"},{default:l(()=>[_l,e(D)]),_:1})]),_:1})])}}});export{Gl as default};
