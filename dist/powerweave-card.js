var t,s=globalThis,i=s.ShadowRoot&&(void 0===s.ShadyCSS||s.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,e=Symbol(),o=/* @__PURE__ */new WeakMap,n=class{constructor(t,s,i){if(this._$cssResult$=!0,i!==e)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(i&&void 0===t){const i=void 0!==s&&1===s.length;i&&(t=o.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(s,t))}return t}toString(){return this.cssText}},r=(t,...s)=>{const i=1===t.length?t[0]:s.reduce((s,i,e)=>s+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[e+1],t[0]);return new n(i,t,e)},h=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let s="";for(const i of t.cssRules)s+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,e))(s)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,f=globalThis,v=f.trustedTypes,m=v?v.emptyScript:"",g=f.reactiveElementPolyfillSupport,y=(t,s)=>t,w={toAttribute(t,s){switch(s){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,s)=>!a(t,s),$={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:b};(t=Symbol).metadata??(t.metadata=Symbol("metadata")),f.litPropertyMetadata??(f.litPropertyMetadata=/* @__PURE__ */new WeakMap);var x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=$){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),e=this.getPropertyDescriptor(t,i,s);void 0!==e&&c(this.prototype,t,e)}}static getPropertyDescriptor(t,s,i){const{get:e,set:o}=l(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t}};return{get:e,set(s){const n=e?.call(this);o?.call(this,s),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,s=[...d(t),...u(t)];for(const i of s)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i)}this._$Eh=/* @__PURE__ */new Map;for(const[s,i]of this.elementProperties){const t=this._$Eu(s,i);void 0!==t&&this._$Eh.set(t,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)s.unshift(h(t))}else void 0!==t&&s.push(h(t));return s}static _$Eu(t,s){const i=s.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=/* @__PURE__ */new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=/* @__PURE__ */new Set)).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=/* @__PURE__ */new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(i)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),o=s.litNonce;void 0!==o&&e.setAttribute("nonce",o),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,i){this._$AK(t,i)}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:w).toAttribute(s,i.type);this._$Em=t,null==o?this.removeAttribute(e):this.setAttribute(e,o),this._$Em=null}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:w;this._$Em=e;const n=o.fromAttribute(s,t.type);this[e]=n??this._$Ej?.get(e)??n,this._$Em=null}}requestUpdate(t,s,i,e=!1,o){if(void 0!==t){const n=this.constructor;if(!1===e&&(o=this[t]),i??(i=n.getPropertyOptions(t)),!((i.hasChanged??b)(o,s)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,s,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,s,{useDefault:i,reflect:e,wrapped:o},n){i&&!(this._$Ej??(this._$Ej=/* @__PURE__ */new Map)).has(t)&&(this._$Ej.set(t,n??s??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),!0===e&&this._$Em!==t&&(this._$Eq??(this._$Eq=/* @__PURE__ */new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];!0!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e)}}let t=!1;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=/* @__PURE__ */new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[y("elementProperties")]=/* @__PURE__ */new Map,x[y("finalized")]=/* @__PURE__ */new Map,g?.({ReactiveElement:x}),(f.reactiveElementVersions??(f.reactiveElementVersions=[])).push("2.1.2");var _=globalThis,k=t=>t,M=_.trustedTypes,S=M?M.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,N="?"+C,E=`<${N}>`,z=document,O=()=>z.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,D="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,T=/>/g,W=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,L=/"/g,F=/^(?:script|style|textarea|title)$/i,G=t=>(s,...i)=>({_$litType$:t,strings:s,values:i}),B=G(1),q=G(2),J=(G(3),Symbol.for("lit-noChange")),H=Symbol.for("lit-nothing"),Z=/* @__PURE__ */new WeakMap,V=z.createTreeWalker(z,129);function K(t,s){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(s):s}var Q=(t,s)=>{const i=t.length-1,e=[];let o,n=2===s?"<svg>":3===s?"<math>":"",r=R;for(let h=0;h<i;h++){const s=t[h];let i,a,c=-1,l=0;for(;l<s.length&&(r.lastIndex=l,a=r.exec(s),null!==a);)l=r.lastIndex,r===R?"!--"===a[1]?r=j:void 0!==a[1]?r=T:void 0!==a[2]?(F.test(a[2])&&(o=RegExp("</"+a[2],"g")),r=W):void 0!==a[3]&&(r=W):r===W?">"===a[0]?(r=o??R,c=-1):void 0===a[1]?c=-2:(c=r.lastIndex-a[2].length,i=a[1],r=void 0===a[3]?W:'"'===a[3]?L:I):r===L||r===I?r=W:r===j||r===T?r=R:(r=W,o=void 0);const d=r===W&&t[h+1].startsWith("/>")?" ":"";n+=r===R?s+E:c>=0?(e.push(i),s.slice(0,c)+A+s.slice(c)+C+d):s+C+(-2===c?h:d)}return[K(t,n+(t[i]||"<?>")+(2===s?"</svg>":3===s?"</math>":"")),e]},X=class t{constructor({strings:s,_$litType$:i},e){let o;this.parts=[];let n=0,r=0;const h=s.length-1,a=this.parts,[c,l]=Q(s,i);if(this.el=t.createElement(c,e),V.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=V.nextNode())&&a.length<h;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(A)){const s=l[r++],i=o.getAttribute(t).split(C),e=/([.?@])?(.*)/.exec(s);a.push({type:1,index:n,name:e[2],strings:i,ctor:"."===e[1]?et:"?"===e[1]?ot:"@"===e[1]?nt:it}),o.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:n}),o.removeAttribute(t));if(F.test(o.tagName)){const t=o.textContent.split(C),s=t.length-1;if(s>0){o.textContent=M?M.emptyScript:"";for(let i=0;i<s;i++)o.append(t[i],O()),V.nextNode(),a.push({type:2,index:++n});o.append(t[s],O())}}}else if(8===o.nodeType)if(o.data===N)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=o.data.indexOf(C,t+1));)a.push({type:7,index:n}),t+=C.length-1}n++}}static createElement(t,s){const i=z.createElement("template");return i.innerHTML=t,i}};function Y(t,s,i=t,e){if(s===J)return s;let o=void 0!==e?i._$Co?.[e]:i._$Cl;const n=P(s)?void 0:s._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,i,e)),void 0!==e?(i._$Co??(i._$Co=[]))[e]=o:i._$Cl=o),void 0!==o&&(s=Y(t,o._$AS(t,s.values),o,e)),s}var tt=class{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:i}=this._$AD,e=(t?.creationScope??z).importNode(s,!0);V.currentNode=e;let o=V.nextNode(),n=0,r=0,h=i[0];for(;void 0!==h;){if(n===h.index){let s;2===h.type?s=new st(o,o.nextSibling,this,t):1===h.type?s=new h.ctor(o,h.name,h.strings,this,t):6===h.type&&(s=new rt(o,this,t)),this._$AV.push(s),h=i[++r]}n!==h?.index&&(o=V.nextNode(),n++)}return V.currentNode=z,e}p(t){let s=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,s),s+=i.strings.length-2):i._$AI(t[s])),s++}},st=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,i,e){this.type=2,this._$AH=H,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=i,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return void 0!==s&&11===t?.nodeType&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=Y(this,t,s),P(t)?t===H||null==t||""===t?(this._$AH!==H&&this._$AR(),this._$AH=H):t!==this._$AH&&t!==J&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==H&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:i}=t,e="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===e)this._$AH.p(s);else{const t=new tt(e,this),i=t.u(this.options);t.p(s),this.T(i),this._$AH=t}}_$AC(t){let s=Z.get(t.strings);return void 0===s&&Z.set(t.strings,s=new X(t)),s}k(s){U(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let e,o=0;for(const n of s)o===i.length?i.push(e=new t(this.O(O()),this.O(O()),this,this.options)):e=i[o],e._$AI(n),o++;o<i.length&&(this._$AR(e&&e._$AB.nextSibling,o),i.length=o)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){const s=k(t).nextSibling;k(t).remove(),t=s}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}},it=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,i,e,o){this.type=1,this._$AH=H,this._$AN=void 0,this.element=t,this.name=s,this._$AM=e,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(/* @__PURE__ */new String),this.strings=i):this._$AH=H}_$AI(t,s=this,i,e){const o=this.strings;let n=!1;if(void 0===o)t=Y(this,t,s,0),n=!P(t)||t!==this._$AH&&t!==J,n&&(this._$AH=t);else{const e=t;let r,h;for(t=o[0],r=0;r<o.length-1;r++)h=Y(this,e[i+r],s,r),h===J&&(h=this._$AH[r]),n||(n=!P(h)||h!==this._$AH[r]),h===H?t=H:t!==H&&(t+=(h??"")+o[r+1]),this._$AH[r]=h}n&&!e&&this.j(t)}j(t){t===H?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},et=class extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===H?void 0:t}},ot=class extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==H)}},nt=class extends it{constructor(t,s,i,e,o){super(t,s,i,e,o),this.type=5}_$AI(t,s=this){if((t=Y(this,t,s,0)??H)===J)return;const i=this._$AH,e=t===H&&i!==H||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==H&&(i===H||e);e&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},rt=class{constructor(t,s,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}};(0,_.litHtmlPolyfillSupport)?.(X,st),(_.litHtmlVersions??(_.litHtmlVersions=[])).push("3.3.3");var ht=globalThis,at=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const s=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=s.firstChild),s}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,s,i)=>{const e=i?.renderBefore??s;let o=e._$litPart$;if(void 0===o){const t=i?.renderBefore??null;e._$litPart$=o=new st(s.insertBefore(O(),t),t,void 0,i??{})}return o._$AI(t),o})(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return J}};function ct(t,s,i){t.dispatchEvent(new CustomEvent(s,{detail:i,bubbles:!0,composed:!0}))}function lt(t,s,i){const e=i?s.hold_action:s.tap_action,o=e?.action??"more-info";if("none"!==o){if("more-info"===o){const i=e?.entity??s.entity;return void(i&&ct(t,"hass-more-info",{entityId:i}))}ct(t,"hass-action",{config:{entity:s.entity,tap_action:e,hold_action:e},action:i?"hold":"tap"})}}at._$litElement$=!0,at.finalized=!0,ht.litElementHydrateSupport?.({LitElement:at}),(0,ht.litElementPolyfillSupport)?.({LitElement:at}),(ht.litElementVersions??(ht.litElementVersions=[])).push("4.2.2");var dt={layout:"auto",compact_width:420,show_status:!0,max_visible:8,min_power:0,show_untracked:!0,untracked_min_power:10,sort_by_power:!0,sort_hysteresis:15,sort_hold:10,kilo_threshold:1e3,watt_decimals:0,kilo_decimals:1,flow_min_width:1.5,flow_max_width:14,particles:!0,particle_duration_min:.4,particle_duration_max:3,particle_reference_power:5e3,origin_tracking:!0,origin_model:"proportional",sky:!0,sun_entity:"sun.sun",sparklines:!0,time_machine:!0,update_interval:500,smoothing:300,animation_fps:0},ut=["solar","grid","battery","generator"];function pt(t,s){if(null==t)return[];if(!Array.isArray(t))throw new Error(`"${s}" must be a list`);return t.filter(t=>t&&"object"==typeof t)}var ft=(t,s,i)=>Math.min(i,Math.max(s,t)),vt=t=>Math.round(10*t)/10,mt=(t,s,i,e)=>{const o=vt((t+i)/2);return`M${vt(t)} ${vt(s)}C${o} ${vt(s)} ${o} ${vt(e)} ${vt(i)} ${vt(e)}`},gt=(t,s,i,e)=>{const o=vt((s+e)/2);return`M${vt(t)} ${vt(s)}C${vt(t)} ${o} ${vt(i)} ${o} ${vt(i)} ${vt(e)}`},yt=(t,s,i)=>s>1?2*(t/(s-1)-.5)*i:0,wt={home:"Home",solar:"Solar",grid:"Grid",battery:"Battery",generator:"Generator",others:"Others ({0})",untracked:"Untracked",unavailable:"Unavailable",self:"Self-sufficiency {0} %",importing:"importing {0}",exporting:"exporting {0}",pct_solar:"{0} % solar",forecast:"Forecast {0}",cost:"Cost now",saved:"Saved today",per_hour:"{0}/h",history:"Time machine",play:"Play the day",pause:"Pause",live:"Live",no_history:"No history available",sunrise:"Sunrise",sunset:"Sunset",expand:"expand",collapse:"collapse"},bt={en:wt,es:{home:"Casa",solar:"Solar",grid:"Red",battery:"Batería",generator:"Generador",others:"Otros ({0})",untracked:"Sin medir",unavailable:"No disponible",self:"Autosuficiencia {0} %",importing:"importando {0}",exporting:"exportando {0}",pct_solar:"{0} % solar",forecast:"Previsión {0}",cost:"Coste actual",saved:"Ahorro de hoy",per_hour:"{0}/h",history:"Máquina del tiempo",play:"Reproducir el día",pause:"Pausa",live:"En vivo",no_history:"No hay histórico disponible",sunrise:"Amanecer",sunset:"Atardecer",expand:"desplegar",collapse:"plegar"}},$t=t=>t>0?t:0;function xt(t,s){const i=t.sources,e=i.map(t=>((t,s)=>{const i=(t,i)=>(t?Math.max(0,s(t)):0)-(i?Math.max(0,s(i)):0);if("grid"===t.type&&(t.import_entity||t.export_entity))return i(t.import_entity,t.export_entity);if("battery"===t.type&&(t.discharge_entity||t.charge_entity))return i(t.discharge_entity,t.charge_entity);const e=s(t.entity)*(t.invert?-1:1);return"solar"===t.type||"generator"===t.type?Math.max(0,e):e})(t,s)),o=e.map($t);let n=0,r=0,h=0,a=0;for(let y=0;y<e.length;y++){const t=e[y];isNaN(t)||(h+=t,a+=o[y],"grid"===i[y].type&&(t>0?n+=t:r-=t))}const c=t.home.entity?s(t.home.entity):NaN,l=Math.max(0,isNaN(c)?h:c);let d=0,u=0;const p=t.consumers.map(t=>{const i=Math.max(0,s(t.entity)*(t.invert?-1:1));return i>0&&(d+=i,t.solar_first&&(u+=i)),i}),f=((t,s,i,e,o)=>{const n=t.length,r=new Array(n).fill(0);let h=0,a=0;for(let f=0;f<n;f++)h+=t[f],s[f]&&(a+=t[f]);if(h<=0)return{rest:r,first:r,home:r};const c=o?Math.min($t(e),$t(i)):0,l=Math.min(c,a),d=h-l;for(let f=0;f<n;f++){const i=s[f]&&a>0?t[f]*(1-l/a):t[f];r[f]=d>0?i/d:0}if(c<=0)return{rest:r,first:r,home:r};const u=l/c,p=r.map((i,e)=>(s[e]&&a>0?u*t[e]/a:0)+(1-u)*i);return{rest:r,first:p,home:r.map((t,s)=>i>0?(p[s]*c+t*(i-c))/i:t)}})(o,i.map(t=>"solar"===t.type),l,u,"priority"===t.origin_model);let v=0,m=0,g=0;for(let y=0;y<e.length;y++){const t=i[y].type;"solar"!==t&&"battery"!==t||(v+=f.home[y]),"solar"===t&&(m+=f.rest[y],g+=f.first[y])}return{src:e,cons:p,home:l,tracked:d,untracked:Math.max(0,l-d),imp:n,exp:r,supply:a,mix:f,self:Math.min(1,v),solarRest:m,solarFirst:g}}function _t(t){const s=new Date(t);return`${s.getFullYear()}-${s.getMonth()+1}-${s.getDate()}`}function kt(t){if(!t)return NaN;const s=Number(t.state);return/\/MWh/i.test(t.attributes?.unit_of_measurement??"")?s/1e3:s}var Mt=class{constructor(t=.15,s=1e4,i=5){this.pct=t,this.hold=s,this.floor=i,this.order=[],this.since=/* @__PURE__ */new Map}update(t,s,i){const e=new Set(t);let o=this.order.filter(t=>e.has(t)),n=o.length!==this.order.length;const r=()=>{const i=new Map(t.map(t=>[t,s(t)||0]));o=[...t].sort((t,s)=>i.get(s)-i.get(t)),this.since.clear(),n=!0};if(o.length!==t.length)r();else{let t=!1;const e=/* @__PURE__ */new Set;for(let n=0;n+1<o.length;n++){const r=s(o[n])||0,h=s(o[n+1])||0;if(h-r>Math.max(this.floor,this.pct*h)){const s=o[n]+"|"+o[n+1];e.add(s);let r=this.since.get(s);void 0===r&&this.since.set(s,r=i),i-r>=this.hold&&(t=!0)}}for(const s of this.since.keys())e.has(s)||this.since.delete(s);t&&r()}return this.order=o,n}},St=t=>t>0?t:0;function At(t,s){if(t.ci>=0)return s.cons[t.ci];if("u"===t.kind)return s.untracked;let i=0;for(const e of t.members)i+=St(s.cons[e]);return i}var Ct=class{constructor(t){this.cfg=t,this.subs=/* @__PURE__ */new Map,this.shown=/* @__PURE__ */new Set,this.untracked=!1,this.top=this.sorter()}sorter(){return new Mt(this.cfg.sort_hysteresis/100,1e3*this.cfg.sort_hold)}sorted(t,s,i,e){return this.cfg.sort_by_power?(t.update(s,i,e),t.order):s}build(t,s,i){const e=this.cfg,o=t.cons,n=e.groups.map(()=>[]),r=[];e.groupOf.forEach((t,s)=>{t<0?r.push("c"+s):n[t].push(s)}),n.forEach((t,s)=>{t.length&&r.push("g"+s)});const h=t=>Number(t.slice(1)),a=t=>St(o[h(t)]),c=t=>"g"===t[0]?(t=>t.reduce((t,s)=>t+St(o[s]),0))(n[h(t)]):a(t),l=(t,s)=>({id:"c"+t,kind:"c",ci:t,gi:e.groupOf[t],members:null,child:s,head:!1}),d=[],u=[],p=/* @__PURE__ */new Set;let f=0;for(const m of this.sorted(this.top,r,c,i)){const t=h(m);if("g"===m[0]){const o=s[m]??!e.groups[t].collapsed;if(d.push({id:m,kind:"g",ci:-1,gi:t,members:n[t],child:!1,head:o}),f++,o){let s=this.subs.get(t);s||this.subs.set(t,s=this.sorter());const e=n[t].map(t=>"c"+t);for(const t of this.sorted(s,e,a,i))d.push(l(h(t),!0))}continue}const r=e.min_power*(this.shown.has(t)?.85:1);f<e.max_visible&&St(o[t])>=r?(d.push(l(t,!1)),p.add(t),f++):u.push(t)}if(this.shown=p,1===u.length)d.push(l(u[0],!1));else if(u.length){const t=!!s.o;if(d.push({id:"o",kind:"o",ci:-1,gi:-1,members:u,child:!1,head:t}),t)for(const s of u)d.push(l(s,!0))}const v=e.untracked_min_power*(this.untracked?.5:1);return this.untracked=e.show_untracked&&t.untracked>=v&&t.untracked>0,this.untracked&&d.push({id:"u",kind:"u",ci:-1,gi:-1,members:null,child:!1,head:!1}),d}},Nt=864e5,Et=(t,s)=>s+((t-s)%Nt+Nt)%Nt;function zt(t){let s=0;for(let e=0;e<60;e++){const i=t(e);i>s&&(s=i)}if(s<=0)return"";let i="M0 20";for(let e=0;e<60;e++){const o=t(e);i+=`L${e} ${Math.round(10*(20-(o>0?o:0)/s*18))/10}`}return i+"L59 20Z"}var Ot=r`
  :host {
    display: block;
  }
  ha-card {
    overflow: hidden;
    contain: content;
    padding: 12px 12px 10px;
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 8px;
  }
  .tt {
    flex: 1;
    min-width: 120px;
  }
  .ti,
  .st,
  .nm,
  .s2 {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ti {
    font-size: 18px;
    font-weight: 500;
  }
  .st,
  .s2 {
    color: var(--secondary-text-color);
  }
  .st {
    font-size: 12px;
  }
  .ch {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    align-items: center;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 12px;
    white-space: nowrap;
    background: var(--secondary-background-color);
  }
  .chip ha-icon,
  .tb ha-icon {
    --mdc-icon-size: 16px;
  }
  .tb {
    border: 0;
    padding: 4px;
    border-radius: 50%;
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .tb[on] {
    color: var(--primary-color);
  }
  .sky {
    display: block;
    width: 100%;
    height: 58px;
    margin-bottom: 8px;
    border-radius: 10px;
    background: linear-gradient(rgba(120, 180, 255, 0.22), rgba(120, 180, 255, 0));
  }
  .sky[night] {
    background: linear-gradient(#0b1533, #1c2c58);
  }
  .sky text {
    font-size: 10px;
    fill: var(--secondary-text-color);
  }
  .sky[night] text {
    fill: #c9d4f5;
  }
  .arc {
    fill: none;
    stroke: var(--secondary-text-color);
    stroke-opacity: 0.45;
    stroke-dasharray: 2 4;
  }
  .su {
    fill: var(--energy-solar-color, #ff9800);
  }
  .mo {
    fill: #e8ecf8;
  }
  .mo,
  .sky[night] .su,
  .sky[off] {
    display: none;
  }
  .sky[night] .mo {
    display: inline;
  }
  .stage {
    position: relative;
  }
  .fl {
    position: absolute;
    left: 0;
    top: 0;
    overflow: visible;
  }
  .f {
    color: var(--c);
    --w: 0px;
  }
  .f path {
    fill: none;
    stroke-linecap: round;
  }
  .f[data-t='grid'][rev] {
    color: var(--energy-grid-return-color, #8353d1);
  }
  .b {
    stroke-width: var(--w);
    opacity: 0.6;
  }
  .p {
    stroke: currentColor;
    stroke-width: 3.5px;
    stroke-dasharray: 0.1 27.9;
    animation: pw var(--d, 2s) linear infinite;
    will-change: stroke-dashoffset;
  }
  .og .p {
    stroke: var(--primary-text-color);
    stroke-width: 3px;
    opacity: 0.75;
  }
  .stp .p {
    animation-timing-function: steps(var(--n, 20));
  }
  [rev] .p {
    animation-direction: reverse;
  }
  .stage[paused] .p {
    animation-play-state: paused;
  }
  [off] .p,
  .nop .p {
    display: none;
  }
  [off] .b {
    stroke: currentColor;
    stroke-width: 1px;
    opacity: 0.2;
  }
  @keyframes pw {
    from {
      stroke-dashoffset: 28;
    }
    to {
      stroke-dashoffset: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .p {
      display: none;
    }
  }
  .stage[hl] .f:not([on]),
  .stage[hl] .n:not([on]) {
    opacity: 0.22;
  }
  .rb {
    fill: var(--card-background-color, #fff);
    stroke: var(--divider-color, #ddd);
    stroke-width: 5px;
  }
  .rg {
    fill: none;
    stroke-width: 5px;
    stroke-dasharray: 0 100;
  }
  .n {
    position: absolute;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 10px;
    outline: 0;
    cursor: pointer;
    contain: layout style;
    -webkit-tap-highlight-color: transparent;
  }
  .n:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .n ha-icon {
    flex: none;
    color: var(--c);
    --mdc-icon-size: 20px;
  }
  .tx {
    flex: 1;
    min-width: 0;
    line-height: 1.25;
  }
  .nm {
    font-size: 12px;
  }
  .s2 {
    font-size: 10px;
  }
  .v {
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .ns {
    padding: 0 8px;
    background: var(--secondary-background-color);
  }
  .ns .v {
    display: block;
    font-size: 14px;
  }
  .nh {
    flex-direction: column;
    justify-content: center;
    gap: 0;
    border-radius: 50%;
    line-height: 1.2;
  }
  .nh .v {
    font-size: 14px;
  }
  .nc {
    padding: 0 6px 0 8px;
    overflow: hidden;
  }
  .head .nm {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .head ha-icon {
    --mdc-icon-size: 16px;
  }
  .sp {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 70%;
    opacity: 0.16;
    fill: var(--c);
    pointer-events: none;
  }
  [na] {
    opacity: 0.55;
  }
  [na] .v {
    font-size: 11px;
    font-weight: 400;
    font-style: italic;
  }
  .dense .nc .s2 {
    display: none;
  }
  .o:not(:empty) + .e:not(:empty)::before {
    content: ' · ';
  }
  .cp .nc {
    align-items: flex-start;
    padding: 4px 6px 0 8px;
  }
  .cp .ns {
    gap: 6px;
    padding: 0 6px;
  }
  .cp .sp {
    display: none;
  }
`,Pt={mW:.001,W:1,kW:1e3,MW:1e6,GW:1e9};function Ut(t,s="."){if(!t)return"";const i=Number(t.state);if(""===t.state||isNaN(i))return t.state;const e=Math.abs(i),o=i.toFixed(e>=100?0:e>=10?1:2),n=t.attributes?.unit_of_measurement;return("."===s?o:o.replace(".",s))+(n?" "+n:"")}var Dt={solar:"var(--energy-solar-color,#ff9800)",grid:"var(--energy-grid-consumption-color,#488fc2)",battery:"var(--energy-battery-out-color,#4db6ac)",generator:"var(--energy-gas-color,#8e021b)"},Rt=["#ffc94d","#ff7043","#ffe082"],jt={solar:"mdi:solar-power-variant",grid:"mdi:transmission-tower",battery:"mdi:battery",generator:"mdi:engine"},Tt=["#4f8cff","#f2a33a","#3fbf8f","#e5687a","#9b7bea","#3bb7c9","#d98b4f","#7fb84a","#d06fc0","#8a94a6"],Wt=3e5,It=t=>t>0?t:0,Lt=t=>console.warn("PowerWeave: history is not available",t);function Ft(t){try{const s=localStorage.getItem(t);return s?JSON.parse(s):void 0}catch{return}}function Gt(t,s){try{localStorage.setItem(t,JSON.stringify(s))}catch{}}var Bt,qt=class extends at{constructor(...t){super(...t),this.m=[],this.M=".",this.S=0,this.A=[],this.N="",this.P={},this.U=[],this.D=1,this.R=!1,this.I=0,this.L=0,this.F=0,this.G=0,this.B=!1,this.q=!0,this.J=null,this.H=[],this.Z=[],this.V="",this.K=null,this.X="",this.Y=[],this.tt=null,this.st=null,this.it="",this.et=null,this.ot=0,this.nt=null,this.rt=0,this.ht=!1,this.ct=[],this.lt=[],this.dt=0,this.ut=0,this.ft=!1,this.vt=!1,this.gt="",this.yt=0,this.wt=!1,this.bt=/* @__PURE__ */new Map,this.$t=0,this.xt=-1,this._t=!1,this.kt=()=>{const t=this.isConnected&&this.q&&!document.hidden;t!==this.B&&(this.B=t,this.J?.toggleAttribute("paused",!t),t?this.R&&this.Mt():(clearTimeout(this.I),this.I=0,this.St?.pause(),this.L&&(cancelAnimationFrame(this.L),this.L=0,this.At(1))))},this.Ct=t=>{return t&&(s=this.Nt.states[t])&&""!==s.state&&null!=s.state?Number(s.state)*(Pt[s.attributes?.unit_of_measurement]??1):NaN;var s},this.Et=t=>{const s=t?this.bt.get(t):void 0;return s?s[this.xt]:NaN},this.zt=t=>{const s=Math.min(1,Math.max(0,(t-this.F)/this.Ot.smoothing));this.At(s*(2-s)),this.L=s<1&&this.B?requestAnimationFrame(this.zt):0},this.Pt=async()=>{if(this._t)return void this.Ut();const t=this.renderRoot.querySelector(".tm");if(t&&this.Ot){this._t=!0,this.renderRoot.querySelector(".tb")?.setAttribute("on",""),Date.now()-this.$t>Wt&&(this.Dt=void 0);try{const[s,i]=await Promise.all([import("./powerweave-timemachine-_wMd91K0.js"),this.Rt()]);if(!this._t)return;this.St?.destroy(),this.St=s.mount(t,this.jt(i))}catch(s){Lt(s),this._t&&(t.textContent=this.Tt("no_history"))}}},this.Wt=t=>{this.ht?this.ht=!1:this.It(this.Lt(t),!1)},this.Ft=t=>{const s=this.Lt(t);clearTimeout(this.rt),this.ht=!1,s&&(this.rt=window.setTimeout(()=>{this.ht=!0,this.It(s,!0)},500))},this.Gt=()=>clearTimeout(this.rt),this.Bt=t=>{const s=this.Lt(t);if(!s)return;const i={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.key];if(i)this.U[this.U.findIndex(t=>t.id===s)+i]?.el.focus();else{if("Enter"!==t.key&&" "!==t.key)return;this.It(s,!1)}t.preventDefault()},this.qt=t=>{"touch"!==t.pointerType&&this.Jt(this.Lt(t)??null)},this.Ht=t=>this.Jt(this.Lt(t)??null),this.Zt=()=>this.Jt(null)}static async getConfigElement(){return(await(import("./powerweave-editor-DmkILeO0.js"))).define({LitElement:at,html:B,css:r,nothing:H},dt),document.createElement("powerweave-card-editor")}static getStubConfig(t){const s=Object.keys(t.states).filter(s=>s.startsWith("sensor.")&&"power"===t.states[s].attributes.device_class),i=s.find(t=>/solar|pv/.test(t)),e=s.find(t=>/grid/.test(t)),o=[];return i&&o.push({type:"solar",entity:i}),e&&o.push({type:"grid",entity:e}),{type:"custom:powerweave-card",title:"Power",sources:o,consumers:s.filter(t=>t!==i&&t!==e).slice(0,5).map(t=>({entity:t}))}}setConfig(t){const s=(t=>{if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const s={...dt},i=s;for(const[h,a]of Object.entries(t))null!=a&&(i[h]=a);s.sources=pt(t.sources,"sources"),s.consumers=pt(t.consumers,"consumers"),s.groups=pt(t.groups,"groups"),s.chips=pt(t.chips,"chips"),s.home=t.home&&"object"==typeof t.home?t.home:{};for(const h of s.sources)if(!ut.includes(h.type))throw new Error(`Unknown source type "${h.type}"`);const e=/* @__PURE__ */new Set,o=/* @__PURE__ */new Set,n=(t,s)=>{s&&"string"==typeof s&&t.add(s)};for(const h of s.sources){for(const t of[h.entity,h.import_entity,h.export_entity,h.charge_entity,h.discharge_entity,h.forecast_entity])n(e,t);n(o,h.soc_entity)}n(e,s.home.entity);for(const h of s.consumers)n(e,h.entity),n(o,h.secondary_entity);for(const h of s.chips)n(o,h.entity);n(o,s.price_entity),n(o,s.export_price_entity),s.sky&&n(o,s.sun_entity),s.history=[...e],s.entities=[.../* @__PURE__ */new Set([...e,...o])];const r=s.groups.map(t=>t.id);return s.groupOf=s.consumers.map(t=>t.group?r.indexOf(t.group):-1),s.key=(t=>{let s=5381;for(let i=0;i<t.length;i++)s=(s<<5)+s+t.charCodeAt(i)|0;return(s>>>0).toString(36)})(s.history.join("|")),s})(t);this.Ut(),this.Ot=s,this.m=[],this.Vt=new Ct(s),this.P=Ft("powerweave-open-"+s.key)??{},this.gt="powerweave-money-"+s.key,this.Kt=s.price_entity?Ft(this.gt)??{day:"",saved:0,t:0}:void 0,this.wt=!1,this.ct=s.consumers.map(()=>new Float32Array(60).fill(NaN)),this.lt=s.consumers.map(()=>0),this.dt=this.ut=0,this.vt=!1,this.Qt=void 0,this.Dt=void 0,this.N="",this._L=void 0,this.R=!0,this.requestUpdate(),this.Nt&&(this.Xt(this.Nt),this.Yt())}set hass(t){this.Nt=t,this.Ot&&this.Xt(t)&&(this.R=!0,this.Mt())}get hass(){return this.Nt}getCardSize(){return Math.ceil(((this._L?.h??250)+70)/50)}getGridOptions(){return{columns:12,min_columns:6,min_rows:3}}Xt(t){const s=this.Ot.entities,i=this.m,e=t.states;let o=!1;for(let h=0;h<s.length;h++){const t=e[s[h]];t!==i[h]&&(i[h]=t,o=!0)}const n=t.locale?.language??t.language,r=(t=>{const s=t?.locale?.number_format;if("comma_decimal"===s)return".";if("decimal_comma"===s||"space_comma"===s)return",";try{return new Intl.NumberFormat(t?.locale?.language).format(1.5).charAt(1)}catch{return"."}})(t);return n===this.ts&&r===this.M||(this.ts=n,this.M=r,this.ss=void 0,this.ns=void 0,this.N="",o=!0),o}connectedCallback(){super.connectedCallback(),this.rs=new ResizeObserver(t=>{const s=Math.round(t[0].contentRect.width)-24;requestAnimationFrame(()=>this.hs(s))}),this.rs.observe(this),"undefined"!=typeof IntersectionObserver&&(this.cs=new IntersectionObserver(t=>{this.q=t[t.length-1].isIntersecting,this.kt()}),this.cs.observe(this)),document.addEventListener("visibilitychange",this.kt),this.kt()}disconnectedCallback(){super.disconnectedCallback(),this.rs?.disconnect(),this.cs?.disconnect(),this.rs=this.cs=void 0,document.removeEventListener("visibilitychange",this.kt),clearTimeout(this.rt),this.Ut(),this.kt(),this.Kt&&Gt(this.gt,this.Kt)}hs(t){t===this.S||t<=0||(this.S=t,this._L=void 0,this.Yt())}Mt(){if(!this.B||this.I||this.xt>=0)return;const t=this.Ot.update_interval-(Date.now()-this.G);t<=0?this.Yt():this.I=window.setTimeout(()=>{this.I=0,this.Yt()},t)}Yt(){const t=this.Ot;if(!t||!this.Nt||this.S<=0)return;const s=Date.now(),i=this.xt<0;this.R=!1,this.G=s;const e=this.ls=xt(t,i?this.Ct:this.Et);if(i){this.ds(e,s);const t=this.Vt.build(e,this.P,s),i=(t=>{let s="";for(const i of t)s+=i.id+(i.head?"^":"")+("o"===i.kind?i.members.length:"")+",";return s})(t);i!==this.N&&(this.N=i,this.A=t,this._L=void 0)}if(!this._L){const s="compact"===t.layout||"auto"===t.layout&&this.S<t.compact_width;return this._L=((t,s,i,e)=>e?((t,s,i)=>{const e=Math.min(s,3)||1,o=Math.ceil(s/e),n=(t-6*(e-1))/e,r=Math.round(t/2),h=8+52*o+20+40,a=[];for(let d=0;d<s;d++){const t=d%e*(n+6),i=8+52*Math.floor(d/e),o=yt(d,s,20);a.push({x:vt(t),y:i,w:vt(n),h:46,d:gt(t+n/2,i+46,r+o,h-Math.sqrt(1600-o*o))})}const c=[];let l=h+40+12;for(const d of i){const s=d.head?26:44,i=d.child?12:0,e=l+s-6;c.push({x:i,y:l,w:t-i,h:s-4,d:d.head?"":`M${i+4} ${e}L${t-4} ${e}`}),l+=s}return{w:t,h:l+8,compact:!0,hx:r,hy:h,r:40,src:a,rows:c,gx1:4,gx2:t-4}})(t,s,i):((t,s,i)=>{const e=ft(.26*t,96,170),o=ft(.38*t,140,260),n=Math.round(e+(t-e-o)/2),r=i.length<=8?46:i.length<=16?38:32;let h=0,a=0;for(const m of i)h+=m.head?26:r,m.head||a++;const c=Math.max(50,58*s/2,Math.min(h/2,170)),l=8+c,d=Math.max(l+c,8+h)+8,u=[];for(let m=0;m<s;m++){const t=l+58*(m-(s-1)/2),i=yt(m,s,22);u.push({x:0,y:vt(t-25),w:vt(e),h:50,d:mt(e,t,n-Math.sqrt(1936-i*i),l+i)})}const p=[];let f=h/2<=c?l-h/2:8,v=0;for(const m of i){const s=m.head?26:r,i=m.child?12:0;let e="";if(!m.head){const r=yt(v++,a,26.4);e=mt(n+Math.sqrt(1936-r*r),l+r,t-o+i,f+s/2)}p.push({x:vt(t-o+i),y:vt(f+2),w:vt(o-i),h:s-4,d:e}),f+=s}return{w:t,h:vt(d),compact:!1,hx:n,hy:vt(l),r:44,src:u,rows:p,gx1:vt(n+35.2),gx2:vt(t-o)}})(t,s,i))(this.S,t.sources.length,this.A,s),void this.requestUpdate()}this.us(e,i&&t.smoothing>0&&this.B)}ds(t,s){const i=this.Ot;if(i.sparklines){const i=Math.floor(s/6e4);if(this.ut&&i!==this.ut){const t=Math.min(60,i-this.ut);this.ct.forEach((s,i)=>{s.copyWithin(0,t),s.fill(NaN,60-t),this.dt&&(s[60-t]=this.lt[i]/this.dt),this.lt[i]=0}),this.dt=0,this.ft=!0}this.ut=i;for(let s=0;s<t.cons.length;s++)this.lt[s]+=It(t.cons[s]);this.dt++}const e=this.Kt;if(e){const o=kt(this.Nt.states[i.price_entity]);((t,s,i,e)=>{const o=_t(s),n=s-t.t,r=t.day!==o;return r?(t.day=o,t.saved=0):n>0&&n<=6e5&&e>0&&i>0&&(t.saved+=i/1e3*e*(n/36e5)),t.t=s,!r&&n<=6e5})(e,s,t.home*t.self,o)||this.wt||(this.wt=!0,this.Rt().then(t=>this.ps(t),Lt)),s-this.yt>6e4&&(this.yt=s,Gt(this.gt,e))}}ps(t){const s=this.Ot,i=this.Kt;if(!i||_t(t.start)!==_t(Date.now()))return;const e=this.bt.get(s.price_entity),o=kt(this.Nt.states[s.price_entity]),n=this.xt;let r=0;for(let h=0;h<t.n;h++){this.xt=h;const t=xt(s,this.Et),i=e&&e[h]==e[h]?e[h]:o;i>0&&(r+=t.home*t.self/1e3*i*(Wt/36e5))}this.xt=n,i.saved=r,this.it=""}Rt(){const t=this.Ot,s=this.Nt;if(!this.Dt){const i=t.history.slice();t.price_entity&&i.push(t.price_entity),this.$t=Date.now(),this.Dt=import("./powerweave-data-BBMFYzjo.js").then(e=>e.loadDay(s,i,t.key,Date.now())).then(t=>(this.Qt=t,this.bt=new Map(t.ids.map((s,i)=>[s,t.data[i]])),t)),this.Dt.catch(()=>this.Dt=void 0)}return this.Dt}fs(t){const s=this.Ot,i=Math.floor(Date.now()/6e4)-60;s.consumers.forEach((s,e)=>{const o=s.entity?this.bt.get(s.entity):void 0;if(!o)return;const n=this.ct[e];for(let r=0;r<60;r++){const e=Math.floor((6e4*(i+r)-t.start)/Wt);n[r]!=n[r]&&e>=0&&e<t.n&&(n[r]=Math.max(0,o[e]*(s.invert?-1:1)))}}),this.ft=!0,this.ls&&this.xt<0&&this.us(this.ls,!1)}vs(t){return((t,s,i=".")=>{const e=Math.abs(t),o=e>=s.kilo_threshold?(e/1e3).toFixed(s.kilo_decimals)+" kW":e.toFixed(s.watt_decimals)+" W";return"."===i?o:o.replace(".",i)})(t,this.Ot,this.M)}Tt(t,s){return((t,s,i)=>{const e=((t,s)=>t[s??""]??t[(s??"").split("-")[0]]??t.en)(bt,t)[s]??wt[s]??s;return void 0===i?e:e.replace("{0}",String(i))})(this.ts,t,s)}us(t,s){const i=this.Ot,e=this.A,o=this.Nt.states,n=i.origin_tracking&&t.supply>0,r=this.xt<0?this.Ct:this.Et;this.D=Math.max(t.home,t.supply,1);for(const h of this.U){let s;if(0===h.kind){const e=i.sources[h.i];if(s=t.src[h.i],h.e){const t=o[e.soc_entity??""],s=e.soc_entity?Ut(t,this.M):this.Tt("forecast",this.vs(r(e.forecast_entity)||0));s!==h.pct&&(h.e.textContent=h.pct=s)}}else if(1===h.kind){s=t.home;const i=t.supply>0?Math.round(100*t.self)+" %":"";i!==h.pct&&(h.e.textContent=h.pct=i)}else{const r=e[h.i];if(s=At(r,t),h.o){let e="";if(n&&s>=1){let o=t.solarRest;if(r.ci>=0)i.consumers[r.ci].solar_first&&(o=t.solarFirst);else if(r.members&&t.solarFirst!==o){o=0;for(const s of r.members)o+=It(t.cons[s])*(i.consumers[s].solar_first?t.solarFirst:t.solarRest);o/=s}e=this.Tt("pct_solar",Math.round(100*o))}e!==h.pct&&(h.o.textContent=h.pct=e)}if(h.e&&r.ci>=0){const t=i.consumers[r.ci].secondary_entity,s=t?o[t]:void 0;s!==h.ref&&(h.ref=s,h.e.textContent=Ut(s,this.M))}}h.na=s!=s,h.to=h.na?0:s,h.from=h.cur}this.gs(t),cancelAnimationFrame(this.L),this.L=0,s?(this.F=performance.now(),this.L=requestAnimationFrame(this.zt)):this.At(1)}At(t){const s=this.Ot,i=t>=1,e=s.flow_min_width,o=this._L.compact?Math.min(6,s.flow_max_width):s.flow_max_width,n=o/this.D;for(const r of this.U){const h=r.cur=i?r.to:r.from+(r.to-r.from)*t,a=Math.abs(h),c=r.na?this.Tt("unavailable"):this.vs(a);c!==r.txt&&(r.v.textContent=r.txt=c);const l=r.f;if(l){const t=a<1?0:Math.round(2*Math.min(o,Math.max(e,a*n)))/2;t!==r.w&&(r.w=t,l.style.setProperty("--w",t+"px"))}if(!i)continue;const d=(r.na?1:0)|(a<1?2:0)|(h<-1?4:0);if(d!==r.bits&&(r.bits=d,r.el.toggleAttribute("na",r.na),l&&(l.toggleAttribute("off",a<1),l.toggleAttribute("rev",h<-1))),l&&a>=1){const t=Math.round(12*Math.min(1,a/s.particle_reference_power));if(t!==r.lv){r.lv=t;const i=1/s.particle_duration_max,e=1/(i+(1/s.particle_duration_min-i)*t/12);l.style.setProperty("--d",e.toFixed(2)+"s"),s.animation_fps>0&&l.style.setProperty("--n",String(Math.max(1,Math.round(e*s.animation_fps))))}}c!==r.aria&&r.el.setAttribute("aria-label",r.name+": "+(r.aria=c))}}gs(t){const s=this.Ot,i=this.Nt.states,e=t.mix;let o="";for(let c=0;c<e.rest.length;c++)o+=`${Math.round(200*e.rest[c])},${Math.round(200*e.first[c])},${Math.round(200*e.home[c])};`;if(o!==this.V){this.V=o,[e.rest,e.first].forEach((t,s)=>{const i=this.H[s];let e=0;i&&t.forEach((t,s)=>{i[2*s].setAttribute("offset",e.toFixed(3)),e+=t,i[2*s+1].setAttribute("offset",e.toFixed(3))})});let t=0;this.Z.forEach((s,i)=>{s.style.strokeDasharray=(100*e.home[i]).toFixed(1)+" 100",s.style.strokeDashoffset=(100*-t).toFixed(1),t+=e.home[i]})}if(this.K){let s=t.supply>0?this.Tt("self",Math.round(100*t.self)):"";const i=t.imp-t.exp;Math.abs(i)>=10&&(s+=(s?" · ":"")+this.Tt(i>0?"importing":"exporting",this.vs(i))),s!==this.X&&(this.K.textContent=this.X=s)}for(let c=0;c<this.Y.length;c++){const t=this.Y[c],e=i[s.chips[c].entity];e!==t.ref&&(t.ref=e,t.el.textContent=Ut(e,this.M))}if(this.Kt&&this.tt){const e=(n=t.imp,r=t.exp,((n||0)*(kt(i[s.price_entity])||0)-(r||0)*(kt(i[s.export_price_entity])||0))/1e3),o=this.Tt("per_hour",this.ys(e)),h=this.ys(this.Kt.saved);o+h!==this.it&&(this.it=o+h,this.tt.textContent=o,this.st.textContent=h)}var n,r;const h=Date.now(),a=this.xt>=0;if(this.et&&(a||h-this.ot>=6e4)&&(this.ot=a?0:h,this.ws(a?this.Qt.start+(this.xt+.5)*Wt:h)),this.ft&&!a){this.ft=!1;for(const t of this.U){if(!t.sp)continue;const s=this.A[t.i],i=s.ci>=0?this.ct[s.ci]:null,e=t=>{if(i)return i[t];let e=0;for(const i of s.members)e+=It(this.ct[i][t]);return e};t.sp.setAttribute("d",zt(e))}}}ys(t){try{return this.ss??(this.ss=new Intl.NumberFormat(this.ts,{style:"currency",currency:this.Nt.config?.currency||"EUR"})),this.ss.format(t||0)}catch{return(t||0).toFixed(2)}}bs(){const t=this.Nt.locale?.time_format;return this.ns??(this.ns=new Intl.DateTimeFormat(this.ts,{hour:"2-digit",minute:"2-digit",hour12:"12"===t||"24"!==t&&void 0}))}ws(t){const s=this.et,i=this.Nt.states[this.Ot.sun_entity]?.attributes,e=Date.parse(i?.next_rising),o=Date.parse(i?.next_setting),n=e==e&&o==o;if(s.toggleAttribute("off",!n),!n)return;const r=((t,s,i)=>{const e=new Date(t);e.setHours(0,0,0,0);const o=e.getTime(),n=Et(s,o),r=Et(i,o);if(n<r&&t>=n&&t<=r)return{t:(t-n)/(r-n),night:!1,rise:n,set:r};const h=t<n?r-Nt:r,a=t<n?n:n+Nt,c=a>h?(t-h)/(a-h):0;return{t:Math.min(1,Math.max(0,c)),night:!0,rise:n,set:r}})(t,e,o),h=20+r.t*(this.S-40),a=42-136*r.t*(1-r.t);s.toggleAttribute("night",r.night),s.querySelector("g").setAttribute("transform",`translate(${h.toFixed(1)} ${a.toFixed(1)})`);const c=this.bs(),l=s.querySelectorAll("text");l[0].textContent="↑ "+c.format(r.rise),l[1].textContent=c.format(r.set)+" ↓"}jt(t){const s=this.Ot;return{day:t,colors:s.sources.map((t,s)=>this.$s(s)),t:t=>this.Tt(t),time:t=>this.bs().format(t),slot:t=>{const i=this.xt;this.xt=t;const e=xt(s,this.Et);let o=-1,n=0,r=0;return s.sources.forEach((t,s)=>{const i=e.src[s];i>1&&(o<0||i>e.src[o])&&(o=s),"solar"===t.type&&(n+=It(i),r+=It(this.Et(t.forecast_entity)))}),this.xt=i,[o,n,r]},scrub:t=>{this.xt=t,this.ot=0,this.Yt()}}}Ut(){this._t=!1,this.St?.destroy(),this.St=void 0;const t=this.renderRoot;t?.querySelector(".tb")?.removeAttribute("on");const s=t?.querySelector(".tm");s&&(s.textContent=""),this.xt>=0&&(this.xt=-1,this.ot=0,this.Yt())}Lt(t){return t.target.closest("[data-n]")?.dataset.n}xs(t){return t?this.U.find(s=>s.id===t):void 0}It(t,s){const i=this.xs(t),e=this.Ot;if(i&&t)if(1===i.kind)lt(i.el,e.home,s);else if(0===i.kind){const t=e.sources[i.i],o=t.entity??t.import_entity??t.discharge_entity;lt(i.el,{...t,entity:o},s)}else{const o=this.A[i.i];o.ci>=0?lt(i.el,e.consumers[o.ci],s):o.members&&!s&&(this.P[t]=!o.head,Gt("powerweave-open-"+e.key,this.P),this.Yt())}}Jt(t){if(t===this.nt)return;const s=(t,s)=>{const i=this.xs(t);i?.el.toggleAttribute("on",s),i?.f?.toggleAttribute("on",s)};s(this.nt,!1),this.nt=t,s(t,!0),this.J?.toggleAttribute("hl",!!t&&"h"!==t)}$s(t){const s=this.Ot.sources,i=s[t];if(i.color)return i.color;let e=0;for(let o=0;o<t;o++)s[o].type===i.type&&e++;return"solar"===i.type&&e?Rt[(e-1)%Rt.length]:Dt[i.type]}_s(t,s){return t.name??this.Nt?.states[t.entity??""]?.attributes.friendly_name??t.entity??s}render(){const t=this.Ot;if(!t)return H;const s=this._L,i=t.title||t.show_status||t.chips.length||t.price_entity||t.time_machine,e=(t,s,i)=>B`<span class="chip" title=${s}
        ><ha-icon icon=${t}></ha-icon>${s?B`<span>${s}</span>`:H}<b
          class=${i}
        ></b
      ></span>`;return B`<ha-card>
      ${i?B`<div class="hd">
              <div class="tt">
                ${t.title?B`<span class="ti">${t.title}</span>`:H}
                ${t.show_status?B`<span class="st" aria-live="off"></span>`:H}
              </div>
              <div class="ch">
                ${t.chips.map(t=>e(t.icon??"mdi:lightning-bolt",t.name??"","cv"))}${t.price_entity?[e("mdi:cash-clock",this.Tt("cost"),"cc"),e("mdi:piggy-bank-outline",this.Tt("saved"),"cs")]:H}${t.time_machine?B`<button
                        class="tb"
                        title=${this.Tt("history")}
                        aria-label=${this.Tt("history")}
                        @click=${this.Pt}
                      >
                        <ha-icon icon="mdi:history"></ha-icon>
                      </button>`:H}
              </div>
            </div>`:H}
      ${t.sky&&s?B`<svg
              class="sky"
              off
              viewBox="0 0 ${s.w} 58"
              role="img"
              aria-label=${this.Tt("sunrise")+" / "+this.Tt("sunset")}
            >
              <path class="arc" d="M20 42Q${s.w/2} -26 ${s.w-20} 42" />
              <g>
                <circle class="su" r="12" opacity=".25" />
                <circle class="su" r="6.5" />
                <path class="mo" d="M2-8a8 8 0 1 0 6 12A7 7 0 0 1 2-8z" />
              </g>
              <text x="6" y="54"></text>
              <text x=${s.w-6} y="54" text-anchor="end"></text>
            </svg>`:H}
      ${s?this.ks(t,s):H}
      <div class="tm"></div>
    </ha-card>`}ks(t,s){const i=this.A,e=this.Nt?.states??{},o=t.origin_tracking,n=(t,s)=>`left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;--c:${s}`,r=(t,s,i,e,o)=>s.d?q`<g class="f ${"currentColor"===o?"":"og"}" data-f=${t} data-t=${e} style="--c:${i}"><path class="b" d=${s.d} stroke=${o}></path><path class="p" d=${s.d}></path></g>`:H,h=i=>q`<linearGradient id=${i} gradientUnits="userSpaceOnUse" x1=${s.gx1} x2=${s.gx2} y1="0" y2="0">${t.sources.map((t,s)=>q`<stop style="stop-color:${this.$s(s)}"></stop><stop style="stop-color:${this.$s(s)}"></stop>`)}</linearGradient>`,a=i.map((s,i)=>{const o=s.ci>=0?t.consumers[s.ci]:void 0,n="g"===s.kind?t.groups[s.gi]:void 0;let r,h,a="var(--disabled-text-color,#9e9e9e)";o?(r=this._s(o,""),h=o.icon??e[o.entity??""]?.attributes.icon??"mdi:flash",a=o.color??Tt[s.ci%Tt.length]):n?(r=n.name??n.id,h=n.icon??"mdi:folder-outline",a=n.color??Tt[(s.gi+5)%Tt.length]):"o"===s.kind?(r=this.Tt("others",s.members.length),h="mdi:dots-horizontal-circle-outline"):(r=this.Tt("untracked"),h="mdi:help-circle-outline");const c=o?o.solar_first:!!s.members?.length&&s.members.every(s=>t.consumers[s].solar_first);return{row:s,i,name:r,color:a,icon:s.head?"mdi:chevron-down":h,first:c}});return B`<div
      class="stage ${s.compact?"cp":""} ${!s.compact&&i.length>16?"dense":""} ${t.particles?"":"nop"} ${t.animation_fps>0?"stp":""}"
      style="height:${s.h}px"
      @click=${this.Wt}
      @keydown=${this.Bt}
      @pointerdown=${this.Ft}
      @pointerup=${this.Gt}
      @pointercancel=${this.Gt}
      @pointerover=${this.qt}
      @pointerleave=${this.Zt}
      @focusin=${this.Ht}
      @focusout=${this.Zt}
    >
      <svg class="fl" width=${s.w} height=${s.h} aria-hidden="true">
        ${o?q`<defs>${h("gr")}${h("gf")}</defs>`:H}
        ${t.sources.map((t,i)=>r("s"+i,s.src[i],this.$s(i),t.type,"currentColor"))}
        ${a.map(t=>r(t.row.id,s.rows[t.i],t.color,"",o?`url(#${t.first?"gf":"gr"})`:"currentColor"))}
        <circle class="rb" cx=${s.hx} cy=${s.hy} r=${s.r-3}></circle>
        <g transform="rotate(-90 ${s.hx} ${s.hy})">
          ${t.sources.map((t,i)=>q`<circle class="rg" cx=${s.hx} cy=${s.hy} r=${s.r-3} pathLength="100" style="stroke:${this.$s(i)}"></circle>`)}
        </g>
      </svg>
      ${t.sources.map((t,i)=>{const e=this._s(t.name?t:{},this.Tt(t.type));return B`<div
          class="n ns"
          data-n=${"s"+i}
          data-l=${e}
          role="button"
          tabindex="0"
          style=${n(s.src[i],this.$s(i))}
        >
          <ha-icon icon=${t.icon??jt[t.type]}></ha-icon>
          <div class="tx">
            <span class="nm">${e}</span><span class="v"></span>${t.soc_entity||t.forecast_entity?B`<span class="s2 e"></span>`:H}
          </div>
        </div>`})}
      <div
        class="n nh"
        data-n="h"
        data-l=${t.home.name??this.Tt("home")}
        role="button"
        tabindex="0"
        style=${n({x:s.hx-s.r,y:s.hy-s.r,w:2*s.r,h:2*s.r,d:""},t.home.color??"var(--primary-color)")}
      >
        <ha-icon icon=${t.home.icon??"mdi:home"}></ha-icon><span class="v"></span
        ><span class="s2 e"></span>
      </div>
      ${a.map(({row:i,i:e,name:o,color:r,icon:h})=>B`<div
            class="n nc ${i.head?"head":""}"
            data-n=${i.id}
            data-i=${e}
            data-l=${o}
            role="button"
            tabindex="0"
            aria-expanded=${i.members?String(i.head):H}
            style=${n(s.rows[e],r)}
          >
            ${t.sparklines&&!i.head&&"u"!==i.kind?B`<svg class="sp" viewBox="0 0 ${59} 20" preserveAspectRatio="none">
                    <path></path>
                  </svg>`:H}
            <ha-icon icon=${h}></ha-icon>
            <div class="tx">
              <span class="nm">${o}</span>${i.head?H:B`<span class="s2"><span class="o"></span><span class="e"></span></span>`}
            </div>
            <span class="v"></span>
          </div>`)}
    </div>`}updated(){const t=this.renderRoot,s=/* @__PURE__ */new Map;t.querySelectorAll("[data-f]").forEach(t=>s.set(t.dataset.f,t));const i=new Map(this.U.map(t=>[t.id,t.cur]));this.nt=null,this.U=Array.from(t.querySelectorAll("[data-n]"),t=>{const e=t.dataset.n,o="h"===e?1:"s"===e[0]?0:2,n=i.get(e)??0;return t.removeAttribute("on"),s.get(e)?.removeAttribute("on"),{id:e,kind:o,i:Number(2===o?t.dataset.i:e.slice(1)),name:t.dataset.l??"",el:t,v:t.querySelector(".v"),e:t.querySelector(".e"),o:t.querySelector(".o"),f:s.get(e)??null,sp:t.querySelector(".sp path"),cur:n,from:n,to:n,na:!1,txt:"",aria:"",w:-1,lv:-1,bits:-1,pct:null,ref:null}}),this.J=t.querySelector(".stage"),this.J?.removeAttribute("hl"),this.J?.toggleAttribute("paused",!this.B),this.H=Array.from(t.querySelectorAll("linearGradient"),t=>Array.from(t.children)),this.Z=Array.from(t.querySelectorAll(".rg")),this.K=t.querySelector(".st"),this.Y=Array.from(t.querySelectorAll(".cv"),t=>({el:t,ref:null})),this.tt=t.querySelector(".cc"),this.st=t.querySelector(".cs"),this.et=t.querySelector(".sky"),this.V=this.X=this.it="",this.ot=0,this.ft=!0,this.ls&&this._L&&(this.us(this.ls,!1),this.Ot.sparklines&&!this.vt&&this.Nt?.callWS&&!this._L.compact&&(this.vt=!0,this.Rt().then(t=>this.fs(t),Lt)))}};qt.styles=Ot,customElements.get("powerweave-card")||(customElements.define("powerweave-card",qt),((Bt=window).customCards??(Bt.customCards=[])).push({type:"powerweave-card",name:"PowerWeave",description:"Power flow with unlimited consumers, origin tracking and a time machine",preview:!0,documentationURL:"https://github.com/horizonteroot/powerweave-card"}),console.info("%c POWERWEAVE %c v0.1.0 ","background:#006fff;color:#fff",""));export{qt as PowerWeaveCard};