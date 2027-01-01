var t,i=globalThis,s=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,e=Symbol(),o=/* @__PURE__ */new WeakMap,n=class{constructor(t,i,s){if(this._$cssResult$=!0,s!==e)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=i}get styleSheet(){let t=this.o;const i=this.t;if(s&&void 0===t){const s=void 0!==i&&1===i.length;s&&(t=o.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&o.set(i,t))}return t}toString(){return this.cssText}},r=(t,...i)=>{const s=1===t.length?t[0]:i.reduce((i,s,e)=>i+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[e+1],t[0]);return new n(s,t,e)},h=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let i="";for(const s of t.cssRules)i+=s.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,e))(i)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,f=globalThis,m=f.trustedTypes,g=m?m.emptyScript:"",v=f.reactiveElementPolyfillSupport,y=(t,i)=>t,w={toAttribute(t,i){switch(i){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,i){let s=t;switch(i){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},b=(t,i)=>!a(t,i),x={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:b};(t=Symbol).metadata??(t.metadata=Symbol("metadata")),f.litPropertyMetadata??(f.litPropertyMetadata=/* @__PURE__ */new WeakMap);var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,i=x){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(t,i),!i.noAccessor){const s=Symbol(),e=this.getPropertyDescriptor(t,s,i);void 0!==e&&c(this.prototype,t,e)}}static getPropertyDescriptor(t,i,s){const{get:e,set:o}=l(this.prototype,t)??{get(){return this[i]},set(t){this[i]=t}};return{get:e,set(i){const n=e?.call(this);o?.call(this,i),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,i=[...d(t),...p(t)];for(const s of i)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const i=litPropertyMetadata.get(t);if(void 0!==i)for(const[t,s]of i)this.elementProperties.set(t,s)}this._$Eh=/* @__PURE__ */new Map;for(const[i,s]of this.elementProperties){const t=this._$Eu(i,s);void 0!==t&&this._$Eh.set(t,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const i=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)i.unshift(h(t))}else void 0!==t&&i.push(h(t));return i}static _$Eu(t,i){const s=i.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=/* @__PURE__ */new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=/* @__PURE__ */new Set)).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=/* @__PURE__ */new Map,i=this.constructor.elementProperties;for(const s of i.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(s)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of e){const e=document.createElement("style"),o=i.litNonce;void 0!==o&&e.setAttribute("nonce",o),e.textContent=s.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,i,s){this._$AK(t,s)}_$ET(t,i){const s=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,s);if(void 0!==e&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:w).toAttribute(i,s.type);this._$Em=t,null==o?this.removeAttribute(e):this.setAttribute(e,o),this._$Em=null}}_$AK(t,i){const s=this.constructor,e=s._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=s.getPropertyOptions(e),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:w;this._$Em=e;const n=o.fromAttribute(i,t.type);this[e]=n??this._$Ej?.get(e)??n,this._$Em=null}}requestUpdate(t,i,s,e=!1,o){if(void 0!==t){const n=this.constructor;if(!1===e&&(o=this[t]),s??(s=n.getPropertyOptions(t)),!((s.hasChanged??b)(o,i)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,i,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,i,{useDefault:s,reflect:e,wrapped:o},n){s&&!(this._$Ej??(this._$Ej=/* @__PURE__ */new Map)).has(t)&&(this._$Ej.set(t,n??i??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||s||(i=void 0),this._$AL.set(t,i)),!0===e&&this._$Em!==t&&(this._$Eq??(this._$Eq=/* @__PURE__ */new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[t,i]of this._$Ep)this[t]=i;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[i,s]of t){const{wrapped:t}=s,e=this[i];!0!==t||this._$AL.has(i)||void 0===e||this.C(i,void 0,s,e)}}let t=!1;const i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(i)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(i)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=/* @__PURE__ */new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[y("elementProperties")]=/* @__PURE__ */new Map,$[y("finalized")]=/* @__PURE__ */new Map,v?.({ReactiveElement:$}),(f.reactiveElementVersions??(f.reactiveElementVersions=[])).push("2.1.2");var _=globalThis,k=t=>t,M=_.trustedTypes,S=M?M.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+z,N=`<${C}>`,E=document,T=()=>E.createComment(""),D=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,O="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,W=/>/g,I=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,R=/"/g,L=/^(?:script|style|textarea|title)$/i,G=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),q=G(1),H=G(2),B=(G(3),Symbol.for("lit-noChange")),J=Symbol.for("lit-nothing"),V=/* @__PURE__ */new WeakMap,X=E.createTreeWalker(E,129);function Y(t,i){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(i):i}var Z=(t,i)=>{const s=t.length-1,e=[];let o,n=2===i?"<svg>":3===i?"<math>":"",r=j;for(let h=0;h<s;h++){const i=t[h];let s,a,c=-1,l=0;for(;l<i.length&&(r.lastIndex=l,a=r.exec(i),null!==a);)l=r.lastIndex,r===j?"!--"===a[1]?r=U:void 0!==a[1]?r=W:void 0!==a[2]?(L.test(a[2])&&(o=RegExp("</"+a[2],"g")),r=I):void 0!==a[3]&&(r=I):r===I?">"===a[0]?(r=o??j,c=-1):void 0===a[1]?c=-2:(c=r.lastIndex-a[2].length,s=a[1],r=void 0===a[3]?I:'"'===a[3]?R:F):r===R||r===F?r=I:r===U||r===W?r=j:(r=I,o=void 0);const d=r===I&&t[h+1].startsWith("/>")?" ":"";n+=r===j?i+N:c>=0?(e.push(s),i.slice(0,c)+A+i.slice(c)+z+d):i+z+(-2===c?h:d)}return[Y(t,n+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]},K=class t{constructor({strings:i,_$litType$:s},e){let o;this.parts=[];let n=0,r=0;const h=i.length-1,a=this.parts,[c,l]=Z(i,s);if(this.el=t.createElement(c,e),X.currentNode=this.el.content,2===s||3===s){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=X.nextNode())&&a.length<h;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(A)){const i=l[r++],s=o.getAttribute(t).split(z),e=/([.?@])?(.*)/.exec(i);a.push({type:1,index:n,name:e[2],strings:s,ctor:"."===e[1]?et:"?"===e[1]?ot:"@"===e[1]?nt:st}),o.removeAttribute(t)}else t.startsWith(z)&&(a.push({type:6,index:n}),o.removeAttribute(t));if(L.test(o.tagName)){const t=o.textContent.split(z),i=t.length-1;if(i>0){o.textContent=M?M.emptyScript:"";for(let s=0;s<i;s++)o.append(t[s],T()),X.nextNode(),a.push({type:2,index:++n});o.append(t[i],T())}}}else if(8===o.nodeType)if(o.data===C)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=o.data.indexOf(z,t+1));)a.push({type:7,index:n}),t+=z.length-1}n++}}static createElement(t,i){const s=E.createElement("template");return s.innerHTML=t,s}};function Q(t,i,s=t,e){if(i===B)return i;let o=void 0!==e?s._$Co?.[e]:s._$Cl;const n=D(i)?void 0:i._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,s,e)),void 0!==e?(s._$Co??(s._$Co=[]))[e]=o:s._$Cl=o),void 0!==o&&(i=Q(t,o._$AS(t,i.values),o,e)),i}var tt=class{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??E).importNode(i,!0);X.currentNode=e;let o=X.nextNode(),n=0,r=0,h=s[0];for(;void 0!==h;){if(n===h.index){let i;2===h.type?i=new it(o,o.nextSibling,this,t):1===h.type?i=new h.ctor(o,h.name,h.strings,this,t):6===h.type&&(i=new rt(o,this,t)),this._$AV.push(i),h=s[++r]}n!==h?.index&&(o=X.nextNode(),n++)}return X.currentNode=E,e}p(t){let i=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++}},it=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=Q(this,t,i),D(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&D(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=K.createElement(Y(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else{const t=new tt(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t}}_$AC(t){let i=V.get(t.strings);return void 0===i&&V.set(t.strings,i=new K(t)),i}k(i){P(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let e,o=0;for(const n of i)o===s.length?s.push(e=new t(this.O(T()),this.O(T()),this,this.options)):e=s[o],e._$AI(n),o++;o<s.length&&(this._$AR(e&&e._$AB.nextSibling,o),s.length=o)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){const i=k(t).nextSibling;k(t).remove(),t=i}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}},st=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,o){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(/* @__PURE__ */new String),this.strings=s):this._$AH=J}_$AI(t,i=this,s,e){const o=this.strings;let n=!1;if(void 0===o)t=Q(this,t,i,0),n=!D(t)||t!==this._$AH&&t!==B,n&&(this._$AH=t);else{const e=t;let r,h;for(t=o[0],r=0;r<o.length-1;r++)h=Q(this,e[s+r],i,r),h===B&&(h=this._$AH[r]),n||(n=!D(h)||h!==this._$AH[r]),h===J?t=J:t!==J&&(t+=(h??"")+o[r+1]),this._$AH[r]=h}n&&!e&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},et=class extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}},ot=class extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}},nt=class extends st{constructor(t,i,s,e,o){super(t,i,s,e,o),this.type=5}_$AI(t,i=this){if((t=Q(this,t,i,0)??J)===B)return;const s=this._$AH,e=t===J&&s!==J||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==J&&(s===J||e);e&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},rt=class{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}};(0,_.litHtmlPolyfillSupport)?.(K,it),(_.litHtmlVersions??(_.litHtmlVersions=[])).push("3.3.3");var ht=globalThis,at=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const i=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=i.firstChild),i}update(t){const i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,i,s)=>{const e=s?.renderBefore??i;let o=e._$litPart$;if(void 0===o){const t=s?.renderBefore??null;e._$litPart$=o=new it(i.insertBefore(T(),t),t,void 0,s??{})}return o._$AI(t),o})(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};function ct(t,i,s){t.dispatchEvent(new CustomEvent(i,{detail:s,bubbles:!0,composed:!0}))}function lt(t,i,s){const e=s?i.hold_action:i.tap_action,o=e?.action??"more-info";if("none"!==o){if("more-info"===o){const s=e?.entity??i.entity;return void(s&&ct(t,"hass-more-info",{entityId:s}))}ct(t,"hass-action",{config:{entity:i.entity,tap_action:e,hold_action:e},action:s?"hold":"tap"})}}at._$litElement$=!0,at.finalized=!0,ht.litElementHydrateSupport?.({LitElement:at}),(0,ht.litElementPolyfillSupport)?.({LitElement:at}),(ht.litElementVersions??(ht.litElementVersions=[])).push("4.2.2");var dt={layout:"auto",orientation:"auto",compact_width:440,metric:"home",performance_mode:"auto",debug:!1,display_mode:"normal",style:"aurora",focus:!1,moments:!0,confetti:!0,pulse_threshold:1e3,show_status:!0,max_visible:8,min_power:0,show_untracked:!0,untracked_min_power:10,sort_by_power:!0,sort_hysteresis:15,sort_hold:10,kilo_threshold:1e3,watt_decimals:0,kilo_decimals:1,flow_min_width:1.5,flow_max_width:14,particles:!0,particle_duration_min:1.2,particle_duration_max:6,particle_reference_power:5e3,origin_tracking:!0,origin_model:"proportional",sky:!0,sun_entity:"sun.sun",sparklines:!0,time_machine:!0,update_interval:500,smoothing:300},pt=["solar","grid","battery","generator"];function ut(t,i){if(null==t)return[];if(!Array.isArray(t))throw new Error(`"${i}" must be a list`);return t.filter(t=>t&&"object"==typeof t)}var ft=(t,i,s)=>Math.min(s,Math.max(i,t)),mt=t=>Math.round(10*t)/10,gt=(t,i,s,e)=>{const o=mt((t+s)/2);return[mt(t),mt(i),o,mt(i),o,mt(e),mt(s),mt(e)]},vt=(t,i,s,e)=>{const o=mt((i+e)/2);return[mt(t),mt(i),mt(t),o,mt(s),o,mt(s),mt(e)]},yt=t=>`M${t[0]} ${t[1]}C${t[2]} ${t[3]} ${t[4]} ${t[5]} ${t[6]} ${t[7]}`,wt=(t,i,s)=>i>1?2*(t/(i-1)-.5)*s:0,bt={home:"Home",solar:"Solar",grid:"Grid",battery:"Battery",generator:"Generator",others:"Others ({0})",untracked:"Untracked",unavailable:"Unavailable",self:"Self-sufficiency {0} %",importing:"importing {0}",exporting:"exporting {0}",pct_solar:"{0} % solar",forecast:"Forecast {0}",cost:"Cost now",saved:"Saved today",per_hour:"{0}/h",history:"Time machine",play:"Play the day",pause:"Pause",live:"Live",no_history:"No history available",sunrise:"Sunrise",sunset:"Sunset",expand:"Open the full view",close:"Close",now:"Now",today:"Today",imported:"Imported",exported:"Exported",self_short:"Self-consumption",cost_today:"Cost",outage:"Grid outage",all_solar:"100 % solar",grid_export:"Exporting",grid_import:"Importing",grid_idle:"Idle",charging:"Charging",discharging:"Discharging",control:"Switch",confirm:"Switch {0}?",energy_today:"Today",more_info:"More info",no_data:"No data: add energy_entity or state_class: measurement"},xt={en:bt,es:{home:"Casa",solar:"Solar",grid:"Red",battery:"Batería",generator:"Generador",others:"Otros ({0})",untracked:"Sin medir",unavailable:"No disponible",self:"Autosuficiencia {0} %",importing:"importando {0}",exporting:"exportando {0}",pct_solar:"{0} % solar",forecast:"Previsión {0}",cost:"Coste actual",saved:"Ahorro de hoy",per_hour:"{0}/h",history:"Máquina del tiempo",play:"Reproducir el día",pause:"Pausa",live:"En vivo",no_history:"No hay histórico disponible",sunrise:"Amanecer",sunset:"Atardecer",expand:"Abrir la vista completa",close:"Cerrar",now:"Ahora",today:"Hoy",imported:"Importado",exported:"Exportado",self_short:"Autoconsumo",cost_today:"Coste",outage:"Corte de red",all_solar:"100 % solar",grid_export:"Exportando",grid_import:"Importando",grid_idle:"En reposo",charging:"Cargando",discharging:"Descargando",control:"Interruptor",confirm:"¿Conmutar {0}?",energy_today:"Hoy",more_info:"Más información",no_data:"Sin datos: añade energy_entity o state_class: measurement"}};function $t(t,i){const s=1-i,e=s*s*s,o=3*s*s*i,n=3*s*i*i,r=i*i*i;return[e*t[0]+o*t[2]+n*t[4]+r*t[6],e*t[1]+o*t[3]+n*t[5]+r*t[7]]}var _t=t=>Math.round(100*t)/100,kt=t=>t>0?t:0;function Mt(t,i){const s=t.sources,e=s.map(t=>((t,i)=>{const s=(t,s)=>(t?Math.max(0,i(t)):0)-(s?Math.max(0,i(s)):0);if("grid"===t.type&&(t.import_entity||t.export_entity))return s(t.import_entity,t.export_entity);if("battery"===t.type&&(t.discharge_entity||t.charge_entity))return s(t.discharge_entity,t.charge_entity);const e=i(t.entity)*(t.invert?-1:1);return"solar"===t.type||"generator"===t.type?Math.max(0,e):e})(t,i)),o=e.map(kt);let n=0,r=0,h=0,a=0;for(let y=0;y<e.length;y++){const t=e[y];isNaN(t)||(h+=t,a+=o[y],"grid"===s[y].type&&(t>0?n+=t:r-=t))}const c=t.home.entity?i(t.home.entity):NaN,l=Math.max(0,isNaN(c)?h:c);let d=0,p=0;const u=t.consumers.map(t=>{const s=Math.max(0,i(t.entity)*(t.invert?-1:1));return s>0&&(d+=s,t.solar_first&&(p+=s)),s}),f=((t,i,s,e,o)=>{const n=t.length,r=new Array(n).fill(0);let h=0,a=0;for(let f=0;f<n;f++)h+=t[f],i[f]&&(a+=t[f]);if(h<=0)return{rest:r,first:r,home:r};const c=o?Math.min(kt(e),kt(s)):0,l=Math.min(c,a),d=h-l;for(let f=0;f<n;f++){const s=i[f]&&a>0?t[f]*(1-l/a):t[f];r[f]=d>0?s/d:0}if(c<=0)return{rest:r,first:r,home:r};const p=l/c,u=r.map((s,e)=>(i[e]&&a>0?p*t[e]/a:0)+(1-p)*s);return{rest:r,first:u,home:r.map((t,i)=>s>0?(u[i]*c+t*(s-c))/s:t)}})(o,s.map(t=>"solar"===t.type),l,p,"priority"===t.origin_model);let m=0,g=0,v=0;for(let y=0;y<e.length;y++){const t=s[y].type;"solar"!==t&&"battery"!==t||(m+=f.home[y]),"solar"===t&&(g+=f.rest[y],v+=f.first[y])}return{src:e,cons:u,home:l,tracked:d,untracked:Math.max(0,l-d),imp:n,exp:r,supply:a,mix:f,self:Math.min(1,m),solarRest:g,solarFirst:v}}function St(t){const i=new Date(t);return`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`}function At(t){if(!t)return NaN;const i=Number(t.state);return/\/MWh/i.test(t.attributes?.unit_of_measurement??"")?i/1e3:i}var zt=class{constructor(t=.15,i=1e4,s=5){this.pct=t,this.hold=i,this.floor=s,this.order=[],this.since=/* @__PURE__ */new Map}update(t,i,s){const e=new Set(t);let o=this.order.filter(t=>e.has(t)),n=o.length!==this.order.length;const r=()=>{const s=new Map(t.map(t=>[t,i(t)||0]));o=[...t].sort((t,i)=>s.get(i)-s.get(t)),this.since.clear(),n=!0};if(o.length!==t.length)r();else{let t=!1;const e=/* @__PURE__ */new Set;for(let n=0;n+1<o.length;n++){const r=i(o[n])||0,h=i(o[n+1])||0;if(h-r>Math.max(this.floor,this.pct*h)){const i=o[n]+"|"+o[n+1];e.add(i);let r=this.since.get(i);void 0===r&&this.since.set(i,r=s),s-r>=this.hold&&(t=!0)}}for(const i of this.since.keys())e.has(i)||this.since.delete(i);t&&r()}return this.order=o,n}},Ct=t=>t>0?t:0;function Nt(t,i){if(t.ci>=0)return i.cons[t.ci];if("u"===t.kind)return i.untracked;let s=0;for(const e of t.members)s+=Ct(i.cons[e]);return s}function Et(t){let i="";for(const s of t)i+=s.id+(s.head?"^":"")+("o"===s.kind?s.members.length:"")+",";return i}var Tt=class{constructor(t){this.cfg=t,this.subs=/* @__PURE__ */new Map,this.shown=/* @__PURE__ */new Set,this.untracked=!1,this.top=this.sorter()}sorter(){return new zt(this.cfg.sort_hysteresis/100,1e3*this.cfg.sort_hold)}sorted(t,i,s,e){return this.cfg.sort_by_power?(t.update(i,s,e),t.order):i}build(t,i,s,e=0){const o=this.cfg,n=t.cons,r=o.groups.map(()=>[]),h=[];o.groupOf.forEach((t,i)=>{t<0?h.push("c"+i):r[t].push(i)}),r.forEach((t,i)=>{t.length&&h.push("g"+i)});const a=t=>Number(t.slice(1)),c=t=>Ct(n[a(t)]),l=t=>"g"===t[0]?(t=>t.reduce((t,i)=>t+Ct(n[i]),0))(r[a(t)]):c(t),d=(t,i)=>({id:"c"+t,kind:"c",ci:t,gi:o.groupOf[t],members:null,child:i,head:!1}),p=e||o.max_visible,u=[],f=[],m=/* @__PURE__ */new Set;let g=0;for(const y of this.sorted(this.top,h,l,s)){const t=a(y);if("g"===y[0]){if(e&&g>=p){f.push(...r[t]);continue}const n=!e&&(i[y]??!o.groups[t].collapsed);if(u.push({id:y,kind:"g",ci:-1,gi:t,members:r[t],child:!1,head:n}),g++,n){let i=this.subs.get(t);i||this.subs.set(t,i=this.sorter());const e=r[t].map(t=>"c"+t);for(const t of this.sorted(i,e,c,s))u.push(d(a(t),!0))}continue}const h=o.min_power*(this.shown.has(t)?.85:1);g<p&&Ct(n[t])>=h?(u.push(d(t,!1)),m.add(t),g++):f.push(t)}if(this.shown=m,1===f.length)u.push(d(f[0],!1));else if(f.length){const t=!e&&!!i.o;if(u.push({id:"o",kind:"o",ci:-1,gi:-1,members:f,child:!1,head:t}),t)for(const i of f)u.push(d(i,!0))}const v=o.untracked_min_power*(this.untracked?.5:1);return this.untracked=o.show_untracked&&t.untracked>=v&&t.untracked>0,this.untracked&&u.push({id:"u",kind:"u",ci:-1,gi:-1,members:null,child:!1,head:!1}),u}},Dt=864e5,Pt=(t,i)=>i+((t-i)%Dt+Dt)%Dt;function Ot(t){let i=0;for(let e=0;e<60;e++){const s=t(e);s>i&&(i=s)}if(i<=0)return"inset(100%)";let s="0% 100%";for(let e=0;e<60;e++){const o=t(e);s+=`,${Math.round(e/59*1e3)/10}% ${Math.round(100-(o>0?o:0)/i*90)}%`}return`polygon(${s},100% 100%)`}var jt=r`
  :host {
    display: block;
    height: 100%;
  }
  ha-card {
    position: relative;
    box-sizing: border-box;
    height: 100%;
    padding: 12px 12px 10px;
    overflow: hidden;
    contain: layout paint style;
    font-variant-numeric: tabular-nums;
  }
  ha-card[fit] {
    overflow-y: auto;
  }
  ha-card[dim] > * {
    opacity: 0.55;
  }
  ha-card > * {
    transition: opacity 0.15s linear;
  }

  /* Header */
  .hd {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 8px;
  }
  .tt {
    flex: 1;
    min-width: 110px;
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
  .bd {
    margin-left: 6px;
    padding: 1px 7px;
    border: 1px solid;
    border-radius: 9px;
    font-size: 11px;
    font-weight: 500;
    vertical-align: 2px;
    color: var(--energy-solar-color, #ff9800);
  }
  .bd:empty {
    display: none;
  }
  .bd[warn] {
    color: var(--error-color, #db4437);
  }
  .ch {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    margin: 2px 0 2px 6px;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 12px;
    white-space: nowrap;
    background: var(--secondary-background-color);
  }
  .chip ha-icon {
    margin-right: 4px;
  }
  .chip b {
    margin-left: 4px;
  }
  .chip ha-icon,
  .tb ha-icon {
    --mdc-icon-size: 16px;
  }
  .tb {
    min-width: 28px;
    height: 28px;
    margin-left: 4px;
    padding: 0 6px;
    border: 0;
    border-radius: 14px;
    font: inherit;
    font-size: 12px;
    color: var(--secondary-text-color);
    background: none;
    cursor: pointer;
  }
  .tb[on] {
    color: var(--primary-color);
  }

  /* Sky */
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

  /* Stage and flows */
  .body {
    display: flex;
  }
  .stage {
    position: relative;
    flex: none;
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
  .f path,
  path.f {
    fill: none;
    stroke-linecap: round;
  }
  .f[data-t='grid'][rev] {
    color: var(--energy-grid-return-color, #8353d1);
  }
  .b {
    stroke: currentColor;
    stroke-width: var(--w);
    opacity: 0.6;
  }
  /* Origin split across the width: a solar stroke next to a stroke for the rest. */
  .sf {
    --sr: var(--sf, 0);
  }
  .sx .bs {
    stroke: var(--so);
    stroke-width: calc(var(--w) * var(--sr, 0));
    transform: translateY(calc(var(--w) * (var(--sr, 0) - 1) / 2));
    opacity: 0.8;
  }
  .sx .og .b {
    stroke: var(--gc);
    stroke-width: calc(var(--w) * (1 - var(--sr, 0)));
    transform: translateY(calc(var(--w) * var(--sr, 0) / 2));
    opacity: 0.8;
  }
  [off] .bs {
    display: none;
  }
  .stage [off] .b,
  .stage .b[off] {
    stroke: currentColor !important;
    stroke-width: 1px;
    transform: none;
    opacity: 0.2;
  }
  .f[out] .b {
    stroke: var(--disabled-text-color, #9e9e9e);
    stroke-width: 2px;
    stroke-dasharray: 2 8;
    opacity: 0.8;
  }

  /* Particles: one element and one transform animation each. The keyframes of each
     flow are written by the card from the curve of that flow (animation-name inline). */
  .pt {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
    animation: var(--d, 3s) linear infinite;
  }
  .pt::before {
    content: '';
    position: absolute;
    left: -2.5px;
    top: -2.5px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--c);
  }
  .pt.og::before {
    background: var(--primary-text-color);
  }
  .pt.d2 {
    animation-delay: calc(var(--d, 3s) / -2);
  }
  .pt[rev] {
    animation-direction: reverse;
  }
  .stage[paused] .pt {
    animation-play-state: paused;
  }
  .pt[off],
  .nop .pt {
    display: none;
  }
  @keyframes pulse {
    from {
      transform: scale(0.4);
      opacity: 0.7;
    }
    to {
      transform: scale(3.2);
      opacity: 0;
    }
  }

  .stage[hl] .f:not([on]),
  .stage[hl] .n:not([on]),
  .stage[hl] .pt:not([on]) {
    opacity: 0.22;
  }
  .f,
  .n {
    transition: opacity 0.15s linear;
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

  /* Nodes */
  .n {
    position: absolute;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    align-content: center;
    align-items: center;
    column-gap: 8px;
    border-radius: 10px;
    outline: 0;
    line-height: 1.25;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .n:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .n > ha-icon {
    grid-row: 1 / span 3;
    color: var(--c);
    --mdc-icon-size: 20px;
  }
  .nm,
  .s2 {
    grid-column: 2;
  }
  .nm {
    font-size: 12px;
  }
  .s2 {
    font-size: 10px;
  }
  .s2:empty {
    display: none;
  }
  .v {
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }
  .nc .v {
    grid-column: 3;
    grid-row: 1 / span 3;
  }
  .ns {
    padding: 0 8px;
    background: var(--secondary-background-color);
  }
  .ns .v {
    grid-column: 2;
    font-size: 14px;
  }
  .nh {
    display: flex;
    flex-direction: column;
    justify-content: center;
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
  .head > ha-icon {
    --mdc-icon-size: 16px;
  }
  /* Sparkline: a clipped pseudo-element, so it costs no node */
  .spk .nc::before {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 70%;
    opacity: 0.16;
    background: var(--c);
    -webkit-clip-path: var(--sp, inset(100%));
    clip-path: var(--sp, inset(100%));
    pointer-events: none;
  }
  /* Long lists write the second line into an attribute instead of an element */
  .nm[data-s]::after {
    content: attr(data-s);
    display: block;
    overflow: hidden;
    font-size: 10px;
    color: var(--secondary-text-color);
    text-overflow: ellipsis;
  }
  .ct {
    grid-column: 4;
    grid-row: 1 / span 3;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: var(--secondary-background-color);
    cursor: pointer;
    --mdc-icon-size: 16px;
  }
  .ct[on] {
    color: var(--text-primary-color, #fff);
    background: var(--c);
  }
  [na] {
    opacity: 0.55;
  }
  [na] .v {
    font-size: 11px;
    font-weight: 400;
    font-style: italic;
  }
  .n[out] > ha-icon {
    color: var(--disabled-text-color, #9e9e9e);
  }
  .n[pulse] > ha-icon::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 20px;
    height: 20px;
    border: 2px solid var(--c);
    border-radius: 50%;
    box-sizing: border-box;
    pointer-events: none;
    animation: pulse 0.9s ease-out 1 both;
  }
  .n > ha-icon {
    position: relative;
  }
  .dense .n {
    line-height: 1.1;
  }
  .dense .nc .nm {
    grid-row: 1 / span 3;
  }
  .cm .nc {
    line-height: 1.15;
  }
  /* Horizontal compact: name above; power and, after a dot, the secondary value below.
     The power is never cut: the secondary value takes what is left of the line. */
  .cm:not(.cp) .nc {
    grid-template-columns: auto auto minmax(0, 1fr);
  }
  .cm:not(.cp) .nc .nm {
    grid-column: 2 / -1;
    grid-row: 1;
  }
  .cm:not(.cp) .nc .v {
    grid-column: 2;
    grid-row: 2;
  }
  .cm:not(.cp) .nc .s2 {
    grid-column: 3;
    grid-row: 2;
    margin-left: -4px;
    font-size: 11px;
  }
  .cm:not(.cp) .nc .s2::before {
    content: '·\\00a0';
  }

  /* Compact layout */
  .cm .nh > ha-icon {
    --mdc-icon-size: 16px;
  }
  .cm .ns {
    column-gap: 6px;
    padding: 0 6px;
  }
  .cp .nc {
    padding-bottom: 4px;
  }

  /* Today panel */
  .td {
    display: none;
    box-sizing: border-box;
    flex: 1;
    min-width: 0;
    padding: 4px 0 4px 16px;
  }
  .side .td,
  ha-card[today] .td {
    display: block;
  }
  ha-card[today] .stage {
    display: none;
  }
  ha-card[today] .td {
    padding-left: 0;
  }
  .dr {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 9px 0;
    border-bottom: 1px solid var(--divider-color, #ddd);
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  .dr b {
    font-size: 15px;
    color: var(--primary-text-color);
  }
  .tn {
    display: none;
    margin: 8px 0 0;
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .td[gap] .tn {
    display: block;
  }
  .th {
    margin: 0 0 4px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* Mini layout */
  .mm {
    display: flex;
  }
  .mc {
    flex: 1;
    min-width: 0;
    color: var(--c);
    cursor: pointer;
  }
  .mc ha-icon {
    --mdc-icon-size: 18px;
  }
  .mv {
    display: block;
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
  }
  .ml {
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .mb {
    position: relative;
    display: flex;
    justify-content: space-between;
    margin-top: 7px;
    padding-bottom: 5px;
    font-size: 12px;
  }
  .mb b {
    font-weight: 600;
  }
  .mb i {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background: var(--c);
    transform-origin: 0 0;
    transform: scaleX(0);
  }
  .mb::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background: var(--c);
    opacity: 0.18;
  }

  /* Tile layout */
  .tile {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-content: center;
    align-items: center;
    column-gap: 12px;
    height: 100%;
    min-height: 56px;
    cursor: pointer;
    outline: 0;
  }
  .tile ha-icon {
    grid-row: 1 / span 3;
    color: var(--c);
    --mdc-icon-size: 28px;
  }
  .tile .ml,
  .tile .tc {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tile .mv {
    font-size: 22px;
  }
  .tc {
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  /* Ambient display: large figures, no chrome */
  ha-card[amb] {
    border: 0;
    box-shadow: none;
    background: none;
  }
  [amb] .v {
    font-size: 17px;
  }
  [amb] .nh .v,
  [amb] .ns .v {
    font-size: 19px;
  }
  [amb] .mv {
    font-size: 30px;
  }
  [amb] .tile .mv {
    font-size: 34px;
  }
  [amb] .ns,
  [amb] .chip {
    background: none;
  }

  /* Style: minimal */
  [data-st='minimal'] .ns,
  [data-st='minimal'] .chip,
  [data-st='minimal'] .sky {
    background: none;
  }
  [data-st='minimal'] .b,
  [data-st='minimal'] .sx .bs,
  [data-st='minimal'] .sx .og .b {
    opacity: 0.45;
  }
  [data-st='minimal'] .spk .nc::before {
    opacity: 0.08;
  }
  [data-st='minimal'] .rb,
  [data-st='minimal'] .rg {
    stroke-width: 3px;
  }

  /* Style: blueprint */
  [data-st='blueprint'] {
    font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  }
  [data-st='blueprint'] .stage {
    background-image:
      linear-gradient(var(--divider-color, #ddd) 1px, transparent 1px),
      linear-gradient(90deg, var(--divider-color, #ddd) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  [data-st='blueprint'] .ns,
  [data-st='blueprint'] .nc,
  [data-st='blueprint'] .chip {
    border: 1px solid var(--c, var(--divider-color, #ddd));
    border-radius: 3px;
    background: var(--card-background-color, #fff);
  }
  [data-st='blueprint'] .nm,
  [data-st='blueprint'] .ti {
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  [data-st='blueprint'] .f path,
  [data-st='blueprint'] path.f {
    stroke-linecap: butt;
  }
  [data-st='blueprint'] .sky {
    border: 1px dashed var(--divider-color, #ddd);
    border-radius: 3px;
    background: none;
  }

  /* Reduced performance: one particle per flow instead of two */
  ha-card[reduced] .pt.d2 {
    display: none;
  }
  /* Lite performance and reduced motion: no particles, no pulse */
  ha-card[lite] .pt,
  ha-card[lite] .n[pulse] > ha-icon::after {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .pt,
    .n[pulse] > ha-icon::after {
      display: none;
    }
  }
`,Ut={mW:.001,W:1,kW:1e3,MW:1e6,GW:1e9};function Wt(t,i="."){if(!t)return"";const s=Number(t.state);if(""===t.state||isNaN(s))return t.state;const e=Math.abs(s),o=s.toFixed(e>=100?0:e>=10?1:2),n=t.attributes?.unit_of_measurement;return("."===i?o:o.replace(".",i))+(n?" "+n:"")}var It={solar:"var(--energy-solar-color,#ff9800)",grid:"var(--energy-grid-consumption-color,#488fc2)",battery:"var(--energy-battery-out-color,#4db6ac)",generator:"var(--energy-gas-color,#8e021b)"},Ft=["#ffc94d","#ff7043","#ffe082"],Rt={solar:"mdi:solar-power-variant",grid:"mdi:transmission-tower",battery:"mdi:battery",generator:"mdi:engine"},Lt=["#4f8cff","#f2a33a","#3fbf8f","#e5687a","#9b7bea","#3bb7c9","#d98b4f","#7fb84a","#d06fc0","#8a94a6"],Gt="var(--disabled-text-color,#9e9e9e)",qt=3e5,Ht=[[0,0],[1,0],[1,1],[2,1],[2,2],[1,2],[0,1]],Bt=t=>t>0?t:0,Jt=t=>console.warn("PowerWeave: history is not available",t);function Vt(t){try{const i=localStorage.getItem(t);return i?JSON.parse(i):void 0}catch{return}}function Xt(t,i){try{localStorage.setItem(t,JSON.stringify(i))}catch{}}var Yt=class extends at{constructor(...t){super(...t),this.M=[],this.S=".",this.A=0,this.N=0,this.D=0,this.P=!1,this.U=!1,this.I="full",this.F=!1,this.R="",this.L=[],this.G="",this.q={},this.H=[],this.B=1,this.J=[],this.V=[],this.X=!1,this.Y=0,this.Z=0,this.K=0,this.tt=0,this.it=!1,this.st=!0,this.et=!1,this.ot=!1,this.nt=0,this.rt=0,this.ht=0,this.ct=0,this.lt=[],this.dt=null,this.ut=null,this.ft=[],this.gt=[],this.vt="",this.yt=null,this.wt=null,this.bt="",this.xt="",this.$t=[],this._t=null,this.kt=null,this.Mt="",this.St=null,this.At=0,this.zt=null,this.Ct=0,this.Nt=!1,this.Et=0,this.Tt=0,this.Dt=0,this.Pt=0,this.Ot=[],this.jt=[],this.Ut=0,this.Wt=0,this.It=!1,this.Ft=!1,this.Rt="",this.Lt=0,this.Gt=!1,this.qt=/* @__PURE__ */new Map,this.Ht=0,this.Bt=-1,this.Jt=!1,this.Vt=!1,this.Xt=0,this.Yt=[],this.Zt=t=>{this.ht||(this.ht=this.ct=t);const i=t-this.ht;if(t-this.ct>50&&this.lt[Math.min(3,Math.floor(i/2e4*4))]++,this.ct=t,i<2e4)return void(this.rt=requestAnimationFrame(this.Zt));this.rt=0;const s=this.lt.filter(t=>t>=3).length>=3,[e,o]=((t,i,s)=>i?"full"===t?["reduced",!0]:["lite",!1]:"reduced"===t&&s?["full",!0]:[t,!1])(this.I,s,this.ot),n=`long frames per 5 s: ${this.lt.join(", ")}; ${s?"sustained stutter":"smooth"}${o?"; measuring again":""}`;this.ot=!1,this.et=o,this.Kt(e,n),this.Qt()},this.ti=()=>{const t=this.isConnected&&this.st&&!document.hidden;if(t!==this.it){if(this.it=t,this.ut?.toggleAttribute("paused",!t),t)return this.X&&this.ii(),this.si(),void this.Qt();this.ei(),clearTimeout(this.Y),this.Y=0,this.oi?.pause(),this.Z&&(cancelAnimationFrame(this.Z),this.Z=0,this.ni(1))}},this.ri=t=>{return t&&(i=this.hi.states[t])&&""!==i.state&&null!=i.state?Number(i.state)*(Ut[i.attributes?.unit_of_measurement]??1):NaN;var i},this.ai=t=>{const i=t?this.qt.get(t):void 0;return i?i[this.Bt]:NaN},this.li=t=>{const i=Math.min(1,Math.max(0,(t-this.K)/this.di.smoothing));this.ni(i*(2-i)),this.Z=i<1&&this.it?requestAnimationFrame(this.li):0},this.pi=async()=>{if(this.Jt)return void this.ui();const t=this.renderRoot.querySelector(".tm");if(t&&this.di){this.Jt=!0,this.renderRoot.querySelector(".tb.th0")?.setAttribute("on",""),Date.now()-this.Ht>qt&&(this.fi=void 0);try{const[i,s]=await Promise.all([import("./powerweave-timemachine-CZmlvdIU.js"),this.mi()]);if(!this.Jt)return;this.oi?.destroy(),this.oi=i.mount(t,this.yi(s))}catch(i){Jt(i),this.Jt&&(t.textContent=this.wi("no_history"))}}},this.bi=async()=>{if(!this.xi&&this.$i&&this.hi)try{const t=await(import("./powerweave-dialog-Ca6h8Fvq.js"));this.xi=t.openDialog({...this.$i,layout:"wide",display_mode:"normal"},this.hi,this.wi("close"),()=>this.xi=void 0)}catch(t){console.warn("PowerWeave: the detail view could not be opened",t)}},this._i=t=>{const i=t.target.closest(".ct");this.Nt?this.Nt=!1:i?this.ki(Number(i.dataset.c)):this.Mi(this.Si(t),!1)},this.Ai=t=>{const i=t.target.closest("[data-m]"),s=t.key;!i||s&&"Enter"!==s&&" "!==s||lt(i,this.zi(i.dataset.m),!1)},this.Ci=t=>{const i=this.Si(t);clearTimeout(this.Ct),this.Nt=!1,i&&!t.target.closest(".ct")&&(this.Ct=window.setTimeout(()=>{this.Nt=!0,this.Mi(i,!0)},500))},this.Ni=()=>clearTimeout(this.Ct),this.Ei=t=>{this.Et=t.clientX,this.Tt=t.clientY},this.Ti=t=>{const i=t.clientX-this.Et;this.P&&Math.abs(i)>60&&Math.abs(t.clientY-this.Tt)<40&&(clearTimeout(this.Ct),this.Nt=!0,this.Di(i<0))},this.Pi=t=>{const i=this.Si(t);if(!i||t.target.closest(".ct"))return;const s={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.key];if(s)this.H[this.H.findIndex(t=>t.id===i)+s]?.el.focus();else{if("Enter"!==t.key&&" "!==t.key)return;this.Mi(i,!1)}t.preventDefault()},this.Oi=t=>{"touch"!==t.pointerType&&this.ji(this.Si(t)??null)},this.Ui=t=>this.ji(this.Si(t)??null),this.Wi=()=>this.ji(null)}static async getConfigElement(){return(await(import("./powerweave-editor-CRJKvqMi.js"))).define({LitElement:at,html:q,css:r,nothing:J},dt),document.createElement("powerweave-card-editor")}static getStubConfig(t){const i=Object.keys(t.states).filter(i=>i.startsWith("sensor.")&&"power"===t.states[i].attributes.device_class),s=i.find(t=>Kt.test(t)),e=i.find(t=>Qt.test(t)),o=[];return s&&o.push({type:"solar",entity:s}),e&&o.push({type:"grid",entity:e}),{type:"custom:powerweave-card",title:"Power",sources:o,consumers:i.filter(t=>t!==s&&t!==e).slice(0,5).map(t=>({entity:t}))}}setConfig(t){const i=(t=>{if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const i={...dt},s=i;for(const[h,a]of Object.entries(t))null!=a&&(s[h]=a);"extended"===i.layout&&(i.layout="wide"),i.auto={};for(const h of["sky","sparklines","time_machine"])i.auto[h]=null==t[h];i.sources=ut(t.sources,"sources"),i.consumers=ut(t.consumers,"consumers"),i.groups=ut(t.groups,"groups"),i.chips=ut(t.chips,"chips"),i.home=t.home&&"object"==typeof t.home?t.home:{};for(const h of i.sources)if(!pt.includes(h.type))throw new Error(`Unknown source type "${h.type}"`);const e=/* @__PURE__ */new Set,o=/* @__PURE__ */new Set,n=(t,i)=>{i&&"string"==typeof i&&t.add(i)};for(const h of i.sources){for(const t of[h.entity,h.import_entity,h.export_entity,h.charge_entity,h.discharge_entity,h.forecast_entity])n(e,t);n(o,h.soc_entity),n(o,h.outage_entity)}n(e,i.home.entity);for(const h of i.consumers)n(e,h.entity),n(o,h.secondary_entity),n(o,h.control_entity);for(const h of i.chips)n(o,h.entity);n(o,i.price_entity),n(o,i.export_price_entity),i.sky&&n(o,i.sun_entity),i.history=[...e],i.entities=[.../* @__PURE__ */new Set([...e,...o])];const r=i.groups.map(t=>t.id);return i.groupOf=i.consumers.map(t=>t.group?r.indexOf(t.group):-1),i.key=(t=>{let i=5381;for(let s=0;s<t.length;s++)i=(i<<5)+i+t.charCodeAt(s)|0;return(i>>>0).toString(36)})(i.history.join("|")),i})(t);this.ui(),this.Ii?.close(),this.di=i,this.$i=t,this.M=[],this.Fi=new Tt(i),this.q=Vt("powerweave-open-"+i.key)??{},this.Rt="powerweave-money-"+i.key,this.Ri=i.price_entity?Vt(this.Rt)??{day:"",saved:0,t:0}:void 0,this.Gt=!1,this.Ot=i.consumers.map(()=>new Float32Array(60).fill(NaN)),this.jt=i.consumers.map(()=>0),this.Ut=this.Wt=0,this.Ft=!1,this.Li=void 0,this.fi=void 0,this.Gi=void 0,this.qi=void 0,this.G="",this._L=void 0,this.Hi(),this.X=!0,this.requestUpdate(),this.hi&&(this.Bi(this.hi),this.Ji())}set hass(t){this.hi=t,this.xi?.update(t),this.di&&this.Bi(t)&&(this.X=!0,this.ii())}get hass(){return this.hi}set layout(t){t!==this.Vi&&(this.Vi=t,this._L=void 0,this.Ji())}get layout(){return this.Vi}getCardSize(){const t=this.di?.layout;return"tile"===t?2:"mini"===t?3:this._L?Math.ceil((this._L.h+70)/50):7}getGridOptions(){switch(this.di?.layout){case"wide":return{columns:"full",min_columns:12,min_rows:6};case"mini":return{columns:12,rows:3,min_columns:6,min_rows:2};case"tile":return{columns:4,rows:2,min_columns:3,min_rows:1};default:return{columns:12,rows:6,min_columns:6,min_rows:3}}}Bi(t){const i=this.di.entities,s=this.M,e=t.states;let o=!1;for(let h=0;h<i.length;h++){const t=e[i[h]];t!==s[h]&&(s[h]=t,o=!0)}const n=t.locale?.language??t.language,r=(t=>{const i=t?.locale?.number_format;if("comma_decimal"===i)return".";if("decimal_comma"===i||"space_comma"===i)return",";try{return new Intl.NumberFormat(t?.locale?.language).format(1.5).charAt(1)}catch{return"."}})(t);return n===this.Xi&&r===this.S||(this.Xi=n,this.S=r,this.Yi=void 0,this.Zi=void 0,this.G="",o=!0),o}Hi(){const t=this.di.performance_mode;if(this.ei(),this.et=this.ot=!1,"auto"!==t)return this.Kt(t,"set in the configuration");const i=navigator;return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?this.Kt("lite","the device asks for reduced motion"):i.connection?.saveData?this.Kt("lite","data saving is on"):(this.ot=i.hardwareConcurrency<=4||i.deviceMemory<=2,this.et=!0,this.Kt(this.ot?"reduced":"full",(this.ot?"few cores or little memory reported; ":"")+"measuring frames"),this.di.debug&&console.info("PowerWeave: "+navigator.userAgent),void this.Qt())}Kt(t,i){this.I=t,this.F="lite"===t,this.dt?.toggleAttribute("lite",this.F),this.dt?.toggleAttribute("reduced","reduced"===t),this.H.length&&!this.Z&&this.ni(1);const s=this.di.performance_mode,e={level:t,mode:s,why:i};window.powerweaveLevel=e,window.dispatchEvent(new CustomEvent("powerweave-level",{detail:e})),this.di.debug&&console.info(`PowerWeave: performance level "${t}" (performance_mode: ${s}; ${i})`)}Qt(){this.et&&this.it&&!this.nt&&!this.rt&&(this.nt=window.setTimeout(()=>{this.nt=0,this.Ki()},1e4))}Ki(){this.lt=new Array(4).fill(0),this.ht=0,this.rt=requestAnimationFrame(this.Zt)}ei(){clearTimeout(this.nt),this.rt&&cancelAnimationFrame(this.rt),this.nt=this.rt=0}connectedCallback(){super.connectedCallback(),this.Qi=new ResizeObserver(t=>{const{width:i,height:s}=t[0].contentRect;requestAnimationFrame(()=>this.ts(Math.round(i),Math.round(s)))}),this.Qi.observe(this),"undefined"!=typeof IntersectionObserver&&(this.ss=new IntersectionObserver(t=>{this.st=t[t.length-1].isIntersecting,this.ti()}),this.ss.observe(this)),document.addEventListener("visibilitychange",this.ti),this.ti()}disconnectedCallback(){super.disconnectedCallback(),this.Qi?.disconnect(),this.ss?.disconnect(),this.Qi=this.ss=void 0,document.removeEventListener("visibilitychange",this.ti),clearTimeout(this.Ct),this.ui(),this.Ii?.close(),this.xi?.close(),this.ti(),this.Ri&&Xt(this.Rt,this.Ri)}ts(t,i){if(t<=0||t===this.A&&i===this.N)return;const s=t!==this.A||"grid"===this.Vi;this.A=t,this.N=i,s&&(this._L=void 0),this.Ji()}ii(){if(!this.it||this.Y||this.Bt>=0)return;const t=this.di.update_interval-(Date.now()-this.tt);t<=0?this.Ji():this.Y=window.setTimeout(()=>{this.Y=0,this.Ji()},t)}ns(t){const i=this.di;return("wide"===this.qi||"compact"===this.qi)&&i[t]&&(!i.auto[t]||"wide"===this.qi)}Ji(){const t=this.di;if(!t||!this.hi||this.A<=0)return;const i=Date.now(),s=this.Bt<0,e="grid"===this.Vi?this.N:0;this.X=!1,this.tt=i;const o=((t,i,s,e)=>{if("auto"!==t)return t;const o=(t,i,s)=>t<(void 0===e?i:i+(s?16:-16));return s>0&&o(s,150,"tile"===e)?"tile":o(i,360,"mini"===e)||s>0&&o(s,215,"mini"===e||"tile"===e)?"mini":o(i,640,"wide"!==e)?"compact":"wide"})(t.layout,this.A,e,this.qi);o!==this.qi&&(this.qi=o,this.G="","wide"!==o&&"compact"!==o&&this.ui());const n=this.rs=Mt(t,s?this.ri:this.ai);if(s&&this.hs(n,i),"mini"===o||"tile"===o){let t=o;return"mini"===o&&(this.L=this.Fi.build(n,{},i,3).filter(t=>t.kind<"h"),t+=Et(this.L)),void(t!==this.G?(this.G=t,this._L=void 0,this.requestUpdate()):this.cs(n))}const r="compact"===o,h=r&&("vertical"===t.orientation||"auto"===t.orientation&&!e&&this.A<t.compact_width),a=r&&e&&!h?e-22-(this.ls()?46:0):0;if(s){const t=r?Math.min(5,Math.max(1,a?Math.floor(a/36)-2:5)):0,s=this.Fi.build(n,this.q,i,t),e=o+(h?"v":"")+Et(s);e!==this.G&&(this.G=e,this.L=s,this._L=void 0)}if(!this._L)return this.P=h,this.U="wide"===o&&"panel"===this.Vi&&this.A>=900,this.D=this.A-24-(this.U?220:0),this._L=((t,i,s,e={})=>e.vertical?((t,i,s)=>{const e=Math.min(i,3)||1,o=Math.ceil(i/e),n=(t-6*(e-1))/e,r=Math.round(t/2),h=8+54*o+20+40,a=[];for(let d=0;d<i;d++){const t=d%e*(n+6),s=8+54*Math.floor(d/e),o=wt(d,i,20),c=vt(t+n/2,s+48,r+o,h-Math.sqrt(1600-o*o));a.push({x:mt(t),y:s,w:mt(n),h:48,d:yt(c),a:[t+n/2,s+48,r+o,h-Math.sqrt(1600-o*o)],c})}const c=[];let l=h+40+12;for(const d of s){const i=d.head?26:48,s=d.child?12:0,e=l+i-6;c.push({x:s,y:l,w:t-s,h:i-4,d:d.head?"":`M${s+4} ${e}L${t-4} ${e}`,a:d.head?void 0:[s+4,e,t-4,e],c:d.head?void 0:[s+4,e,s+4+(t-8-s)/3,e,t-4-(t-8-s)/3,e,t-4,e]}),l+=i}return{w:t,h:l+8,compact:!0,hx:r,hy:h,r:40,src:a,rows:c,gx1:4,gx2:t-4}})(t,i,s):((t,i,s,e,o)=>{const n=e?36:44,r=e?ft(.27*t,90,130):ft(.26*t,96,170),h=e?ft(.34*t,120,180):ft(.38*t,140,260),a=Math.round(r+(t-r-h)/2);let c=0,l=0;for(const x of s)c+=x.head?26/46:1,x.head||l++;let d=s.length<=8?46:s.length<=16?38:32,p=e?52:58;o>0&&(d=ft(Math.floor((o-16)/Math.max(1,c)),30,46),p=ft(Math.floor((o-16)/Math.max(1,i)),40,p));const u=s.reduce((t,i)=>t+(i.head?26:d),0),f=Math.max(n+6,i*p/2,Math.min(u/2,170)),m=8+f,g=Math.max(m+f,8+u)+8,v=[];for(let x=0;x<i;x++){const t=m+(x-(i-1)/2)*p,s=wt(x,i,.5*n),e=gt(r,t,a-Math.sqrt(n*n-s*s),m+s);v.push({x:0,y:mt(t-(p-8)/2),w:mt(r),h:p-8,d:yt(e),a:[r,t,a-Math.sqrt(n*n-s*s),m+s],c:e})}const y=[];let w=u/2<=f?m-u/2:8,b=0;for(const x of s){const i=x.head?26:d,s=x.child?12:0;let e,o,r="";if(!x.head){const c=wt(b++,l,.6*n);e=[a+Math.sqrt(n*n-c*c),m+c,t-h+s,w+i/2],o=gt(e[0],e[1],e[2],e[3]),r=yt(o)}y.push({x:mt(t-h+s),y:mt(w+2),w:mt(h-s),h:i-4,d:r,a:e,c:o}),w+=i}return{w:t,h:mt(g),compact:!1,hx:a,hy:mt(m),r:n,src:v,rows:y,gx1:mt(a+.8*n),gx2:mt(t-h)}})(t,i,s,!!e.small,e.avail??0))(this.D,t.sources.length,this.L,{vertical:h,small:r,avail:a}),void this.requestUpdate();this.ds(n,s&&t.smoothing>0&&this.it&&!this.F)}hs(t,i){const s=this.di;if(s.sparklines){const s=Math.floor(i/6e4);if(this.Wt&&s!==this.Wt){const t=Math.min(60,s-this.Wt);this.Ot.forEach((i,s)=>{i.copyWithin(0,t),i.fill(NaN,60-t),this.Ut&&(i[60-t]=this.jt[s]/this.Ut),this.jt[s]=0}),this.Ut=0,this.It=!0}this.Wt=s;for(let i=0;i<t.cons.length;i++)this.jt[i]+=Bt(t.cons[i]);this.Ut++}const e=this.Ri;if(e){const o=At(this.hi.states[s.price_entity]);((t,i,s,e)=>{const o=St(i),n=i-t.t,r=t.day!==o;return r?(t.day=o,t.saved=0):n>0&&n<=6e5&&e>0&&s>0&&(t.saved+=s/1e3*e*(n/36e5)),t.t=i,!r&&n<=6e5})(e,i,t.home*t.self,o)||this.Gt||!this.hi.callWS||(this.Gt=!0,this.mi().then(t=>{St(t.start)===St(Date.now())&&(e.saved=this.ps(t).saved,this.Mt="")},Jt)),i-this.Lt>6e4&&(this.Lt=i,Xt(this.Rt,e))}}ps(t){const i=this.di,s=this.hi.states,e=this.qt.get(i.price_entity??""),o=this.qt.get(i.export_price_entity??""),n=At(s[i.price_entity??""])||0,r=At(s[i.export_price_entity??""])||0,h=this.Bt,a={pos:i.sources.map(()=>0),neg:i.sources.map(()=>0),home:0,buy:0,sell:0,saved:0},c=qt/36e5/1e3;for(let l=0;l<t.n;l++){this.Bt=l;const t=Mt(i,this.ai),s=e&&e[l]==e[l]?e[l]:n,h=o&&o[l]==o[l]?o[l]:r,d=t.home*t.self;t.src.forEach((t,i)=>{a.pos[i]+=Bt(t)*c,a.neg[i]+=Bt(-t)*c}),a.home+=t.home*c,a.buy+=t.imp*s*c,a.sell+=t.exp*h*c,a.saved+=d*s*c}return this.Bt=h,a}async us(){const t=await this.mi();return(await(import("./powerweave-data-DsXZA6OC.js"))).totals(this.hi,this.di,t,this.ps(t),Date.now())}mi(){const t=this.di,i=this.hi;if(!this.fi){const s=t.history.slice();for(const i of[t.price_entity,t.export_price_entity])i&&s.push(i);this.Ht=Date.now(),this.fi=import("./powerweave-data-DsXZA6OC.js").then(e=>e.loadDay(i,s,t.key,Date.now(),t.debug)).then(t=>(this.Li=t,this.qt=new Map(t.ids.map((i,s)=>[i,t.data[s]])),t)),this.fi.catch(()=>this.fi=void 0)}return this.fi}si(){!this.Ft&&this.it&&"wide"===this.qi&&this.ns("sparklines")&&this.hi?.callWS&&(this.Ft=!0,this.mi().then(t=>this.fs(t),Jt))}fs(t){const i=this.di,s=Math.floor(Date.now()/6e4)-60;i.consumers.forEach((i,e)=>{const o=i.entity?this.qt.get(i.entity):void 0;if(!o)return;const n=this.Ot[e];for(let r=0;r<60;r++){const e=Math.floor((6e4*(s+r)-t.start)/qt);n[r]!=n[r]&&e>=0&&e<t.n&&(n[r]=Math.max(0,o[e]*(i.invert?-1:1)))}}),this.It=!0,this.rs&&this._L&&this.Bt<0&&this.ds(this.rs,!1)}gs(){!this.Yt.length||!this.hi?.callWS||Date.now()-this.Xt<qt||(this.Xt=Date.now(),Date.now()-this.Ht>qt&&(this.fi=void 0),this.us().then(t=>{this.Gi=t,this.vs()},Jt))}vs(){const t=this.Gi;if(!t||this.Yt.length<5)return;const i=t=>t==t?this.ys(t,1)+" kWh":"—",s=t.home>0&&t.self==t.self?Math.round(100*Math.min(1,t.self/t.home))+" % · ":"",e=[t.solar,t.imp,t.exp,t.self,t.cost];[i(t.solar),i(t.imp),i(t.exp),s+i(t.self),t.cost==t.cost?this.ws(t.cost):"—"].forEach((t,i)=>this.Yt[i].textContent=t),this.Yt[0].closest(".td").toggleAttribute("gap",e.some(isNaN))}ys(t,i){const s=t.toFixed(i);return"."===this.S?s:s.replace(".",this.S)}bs(t){return((t,i,s=".")=>{const e=Math.abs(t),o=e>=i.kilo_threshold?(e/1e3).toFixed(i.kilo_decimals)+" kW":e.toFixed(i.watt_decimals)+" W";return"."===s?o:o.replace(".",s)})(t,this.di,this.S)}wi(t,i){return((t,i,s)=>{const e=((t,i)=>t[i??""]??t[(i??"").split("-")[0]]??t.en)(xt,t)[i]??bt[i]??i;return void 0===s?e:e.replace("{0}",String(s))})(this.Xi,t,i)}xs(t){const i=t.imp-t.exp;return Math.abs(i)>=10?this.wi(i>0?"importing":"exporting",this.bs(i)):""}ds(t,i){const s=this.di,e=this.L,o=this.hi.states,n=this.Bt<0,r="wide"===this.qi&&s.origin_tracking&&t.supply>0,h=n&&s.moments&&!this.F,a=n?this.ri:this.ai;this.B=Math.max(t.home,t.supply,1);for(const c of this.H){let i,l="",d=!1;if(0===c.kind){const e=s.sources[c.i];i=t.src[c.i],e.soc_entity?l=Wt(o[e.soc_entity],this.S):e.forecast_entity&&(l=this.wi("forecast",this.bs(a(e.forecast_entity)||0))),"grid"===e.type&&(d="on"===o[e.outage_entity??""]?.state||n&&i!=i)}else if(1===c.kind)i=t.home,t.supply>0&&(l=Math.round(100*t.self)+" %");else{const n=e[c.i],a=n.ci>=0?s.consumers[n.ci]:void 0;if(i=Nt(n,t),r&&i>=1){let e=t.solarRest;if(a)a.solar_first&&(e=t.solarFirst);else if(n.members&&t.solarFirst!==e){e=0;for(const i of n.members)e+=Bt(t.cons[i])*(s.consumers[i].solar_first?t.solarFirst:t.solarRest);e/=i}l=this.wi("pct_solar",Math.round(100*e))}if(a){const t=Wt(o[a.secondary_entity??""],this.S);if(t&&(l+=(l?" · ":"")+t),c.c){const t=o[a.control_entity];t!==c.cref&&(c.cref=t,c.c.toggleAttribute("on","on"===t?.state))}const e=a.threshold??s.pulse_threshold;h&&!c.fresh&&c.to<e&&i>=e&&(c.el.removeAttribute("pulse"),c.el.offsetWidth,c.el.setAttribute("pulse",""))}}c.s&&l!==c.sub&&(c.sub=l,c.sa?c.s.setAttribute("data-s",l):c.s.textContent=l),c.fresh=!1,c.na=i!=i,c.to=c.na?0:i,c.from=c.cur,d!==c.el.hasAttribute("out")&&(c.el.toggleAttribute("out",d),c.f?.toggleAttribute("out",d),c.bits=-1)}this.$s(t),cancelAnimationFrame(this.Z),this.Z=0,i?(this.K=performance.now(),this.Z=requestAnimationFrame(this.li)):this.ni(1),this.Ii?.update()}ni(t){const i=this.di,s=t>=1,e="compact"===this.qi,o=i.flow_min_width,n=Math.min(i.flow_max_width,this.P?6:e?10:99),r=n/this.B;for(const h of this.H){const e=h.cur=s?h.to:h.from+(h.to-h.from)*t,a=Math.abs(e),c=h.na?this.wi("unavailable"):this.bs(a);c!==h.txt&&(h.v.textContent=h.txt=c);const l=h.f;if(l){const t=a<1?0:Math.round(2*Math.min(n,Math.max(o,a*r)))/2;t!==h.w&&(h.w=t,l.style.setProperty("--w",t+"px"))}if(!s)continue;const d=a<1||h.el.hasAttribute("out"),p=!/[1-9]/.test(c)||"reduced"===this.I&&a<.1*this.B,u=(h.na?1:0)|(d?2:0)|(e<-1?4:0)|(p?8:0);if(u!==h.bits){h.bits=u,h.el.toggleAttribute("na",h.na),l&&(l.toggleAttribute("off",a<1),l.toggleAttribute("rev",e<-1));for(const t of h.p)t.toggleAttribute("off",d||p),t.toggleAttribute("rev",e<-1)}if(h.p.length&&!d){const t=Math.round(12*Math.min(1,a/i.particle_reference_power));if(t!==h.lv){h.lv=t;const s=1/i.particle_duration_max,e=(1/(s+(1/i.particle_duration_min-s)*t/12)).toFixed(2)+"s";for(const t of h.p)t.style.setProperty("--d",e)}}c!==h.aria&&h.el.setAttribute("aria-label",h.name+": "+(h.aria=c))}}$s(t){const i=this.di,s=this.hi.states,e=t.mix;let o=`${Math.round(100*t.solarRest)},${Math.round(100*t.solarFirst)};`;for(let c=0;c<e.rest.length;c++)o+=`${Math.round(200*e.rest[c])},${Math.round(200*e.first[c])},${Math.round(200*e.home[c])};`;if(o!==this.vt){this.vt=o;const i=this.ut;i?.style.setProperty("--sr",t.solarRest.toFixed(2)),i?.style.setProperty("--sf",t.solarFirst.toFixed(2)),[e.rest,e.first].forEach((t,i)=>{const s=this.ft[i];let e=0;s&&t.forEach((t,i)=>{s[2*i].setAttribute("offset",e.toFixed(3)),e+=t,s[2*i+1].setAttribute("offset",e.toFixed(3))})});let s=0;this.gt.forEach((t,i)=>{t.style.strokeDasharray=(100*e.home[i]).toFixed(1)+" 100",t.style.strokeDashoffset=(100*-s).toFixed(1),s+=e.home[i]})}if(this.yt){let i=t.supply>0?this.wi("self",Math.round(100*t.self)):"";const s=this.xs(t);s&&(i+=(i?" · ":"")+s),i!==this.bt&&(this.yt.textContent=this.bt=i)}if(this.wt){const s=this.H.some(t=>t.el.hasAttribute("out"));let e="";s?e=this.wi("outage"):i.moments?t.supply>0&&t.self>=.995&&t.imp<10&&(e=t.exp>=10?this.wi("grid_export"):this.wi("all_solar")):e="",e!==this.xt&&(this.wt.textContent=this.xt=e,this.wt.toggleAttribute("warn",s))}for(let c=0;c<this.$t.length;c++){const t=this.$t[c],e=s[i.chips[c].entity];e!==t.ref&&(t.ref=e,t.el.textContent=Wt(e,this.S))}if(this.Ri&&this._t){const e=(n=t.imp,r=t.exp,((n||0)*(At(s[i.price_entity])||0)-(r||0)*(At(s[i.export_price_entity])||0))/1e3),o=this.wi("per_hour",this.ws(e)),h=this.ws(this.Ri.saved);o+h!==this.Mt&&(this.Mt=o+h,this._t.textContent=o,this.kt&&(this.kt.textContent=h))}var n,r;const h=Date.now(),a=this.Bt>=0;if((a||h-this.At>=6e4)&&(this.At=a?0:h,this._s(a?this.Li.start+(this.Bt+.5)*qt:h,!a)),this.It&&!a){this.It=!1;for(const t of this.H){if(!t.sp)continue;const i=this.L[t.i],s=i.ci>=0?this.Ot[i.ci]:null,e=t=>{if(s)return s[t];let e=0;for(const s of i.members)e+=Bt(this.Ot[s][t]);return e};t.el.style.setProperty("--sp",Ot(e))}}}ws(t){try{return this.Yi??(this.Yi=new Intl.NumberFormat(this.Xi,{style:"currency",currency:this.hi.config?.currency||"EUR"})),this.Yi.format(t||0)}catch{return(t||0).toFixed(2)}}ks(){const t=this.hi.locale?.time_format;return this.Zi??(this.Zi=new Intl.DateTimeFormat(this.Xi,{hour:"2-digit",minute:"2-digit",hour12:"12"===t||"24"!==t&&void 0}))}_s(t,i){const s=this.di,e=this.hi.states[s.sun_entity]?.attributes,o=Date.parse(e?.next_rising),n=Date.parse(e?.next_setting),r=o==o&&n==n?((t,i,s)=>{const e=new Date(t);e.setHours(0,0,0,0);const o=e.getTime(),n=Pt(i,o),r=Pt(s,o);if(n<r&&t>=n&&t<=r)return{t:(t-n)/(r-n),night:!1,rise:n,set:r};const h=t<n?r-Dt:r,a=t<n?n:n+Dt,c=a>h?(t-h)/(a-h):0;return{t:Math.min(1,Math.max(0,c)),night:!0,rise:n,set:r}})(t,o,n):void 0,h=this.St;if(h&&(h.toggleAttribute("off",!r),r)){const t=20+r.t*(this.D-40),i=42-136*r.t*(1-r.t);h.toggleAttribute("night",r.night),h.querySelector("g").setAttribute("transform",`translate(${t.toFixed(1)} ${i.toFixed(1)})`);const s=h.querySelectorAll("text");s[0].textContent="↑ "+this.ks().format(r.rise),s[1].textContent=this.ks().format(r.set)+" ↓"}if(!i)return;const a=this.dt;if(a&&"ambient"===s.display_mode&&(a.toggleAttribute("dim",!!r?.night),t-this.Pt>=12e4)){this.Pt=t;const[i,s]=Ht[this.Dt=(this.Dt+1)%Ht.length];a.style.transform=`translate(${i}px,${s}px)`}this.gs();const c=r?!r.night:void 0;this.Ms&&!1===c&&this.Ss(),this.Ms=c}Ss(){const t=this.di,i="powerweave-confetti-"+t.key,s=St(Date.now()),e=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;t.moments&&t.confetti&&!this.F&&!e&&this.it&&this.hi?.callWS&&Vt(i)!==s&&(this.fi=void 0,this.us().then(t=>{if(t.home>0&&t.imp<=.005*t.home&&this.dt)return Xt(i,s),import("./powerweave-confetti-DJhyv25J.js").then(t=>t.confetti(this.dt))},Jt))}yi(t){const i=this.di;return{day:t,colors:i.sources.map((t,i)=>this.As(i)),t:t=>this.wi(t),time:t=>this.ks().format(t),slot:t=>{const s=this.Bt;this.Bt=t;const e=Mt(i,this.ai);let o=-1,n=0,r=0;return i.sources.forEach((t,i)=>{const s=e.src[i];s>1&&(o<0||s>e.src[o])&&(o=i),"solar"===t.type&&(n+=Bt(s),r+=Bt(this.ai(t.forecast_entity)))}),this.Bt=s,[o,n,r]},scrub:t=>{this.Bt=t,this.At=0,this.Ji()}}}ui(){this.Jt=!1,this.oi?.destroy(),this.oi=void 0;const t=this.renderRoot;t?.querySelector(".tb.th0")?.removeAttribute("on");const i=t?.querySelector(".tm");i&&(i.textContent=""),this.Bt>=0&&(this.Bt=-1,this.At=0,this.Ji())}async zs(t,i){const s=this.di,e=s.consumers[i],o=this.dt;if(this.Ii||!o)return;const n=t.el.getBoundingClientRect();try{const r=await(import("./powerweave-focus-CCcgwU0G.js")),h=this.hi?.callWS?await this.mi().catch(()=>{}):void 0,a=h&&e.entity&&!h.none.includes(e.entity)?this.qt.get(e.entity):void 0,c=e.energy_entity,l=c?(await(await(import("./powerweave-data-DsXZA6OC.js"))).readEnergy(this.hi,[{id:c,reset:e.energy_reset}],[],Date.now())).kwh[c]:a?0:NaN;let d=0,p=0;const u=/* @__PURE__ */new Float32Array(288);if(h&&a){const t=this.Bt;for(let o=0;o<h.n;o++){this.Bt=o;const t=Mt(s,this.ai),n=Bt(t.cons[i]);u[o]=n,d+=n,p+=n*(e.solar_first?t.solarFirst:t.solarRest)}this.Bt=t}const f=e.control_entity,m={title:t.name,icon:t.el.querySelector("ha-icon")?.getAttribute("icon")??"mdi:flash",color:t.el.style.getPropertyValue("--c"),from:n,lite:this.F,power:()=>this.Cs(t.id)?.txt??this.bs(Bt(this.rs?.cons[i]??0)),energy:h?l==l?this.ys(c?l:d*qt/36e5/1e3,1)+" kWh":"—":"",solar:a&&d>0?this.wi("pct_solar",Math.round(p/d*100)):"",series:u,control:f?{on:()=>"on"===this.hi?.states[f]?.state,toggle:()=>this.ki(i)}:void 0,moreInfo:()=>lt(this,{entity:e.entity},!1),t:t=>this.wi(t),closed:()=>this.Ii=void 0};!this.Ii&&this.isConnected&&(this.Ii=r.openFocus(o,m))}catch(r){console.warn("PowerWeave: the focus view could not be opened",r)}}ki(t){const i=this.di.consumers[t],s=i.control_entity;if(!s||!this.hi?.callService)return;const e=this.Ns(i,s);if(i.control_confirm&&!window.confirm(this.wi("confirm",e)))return;const o=s.split(".")[0];this.hi.callService(o,/button$/.test(o)?"press":"toggle",{entity_id:s})}Si(t){return t.target.closest("[data-n]")?.dataset.n}Cs(t){return t?this.H.find(i=>i.id===t):void 0}Mi(t,i){const s=this.Cs(t),e=this.di;if(s&&t)if(1===s.kind)lt(s.el,e.home,i);else if(0===s.kind)lt(s.el,this.Es(s.i),i);else{const o=this.L[s.i];if(o.ci>=0){const t=e.consumers[o.ci],n=(i?t.hold_action:t.tap_action)?.action;"focus"===n||!n&&!i&&e.focus?this.zs(s,o.ci):lt(s.el,t,i)}else o.members&&!i&&("compact"===this.qi?this.bi():(this.q[t]=!o.head,Xt("powerweave-open-"+e.key,this.q),this.Ji()))}}Es(t){const i=this.di.sources[t];return{...i,entity:i.entity??i.import_entity??i.discharge_entity}}Di(t){this.Vt=t,this.dt?.toggleAttribute("today",t),this.renderRoot.querySelectorAll(".tv").forEach((i,s)=>{i.toggleAttribute("on",1===s===t),i.setAttribute("aria-pressed",String(1===s===t))}),t&&this.gs()}ji(t){if(t===this.zt)return;const i=(t,i)=>{const s=this.Cs(t);if(s){s.el.toggleAttribute("on",i),s.f?.toggleAttribute("on",i);for(const t of s.p)t.toggleAttribute("on",i)}};i(this.zt,!1),this.zt=t,i(t,!0),this.ut?.toggleAttribute("hl",!!t&&"h"!==t)}As(t){const i=this.di.sources,s=i[t];if(s.color)return s.color;let e=0;for(let o=0;o<t;o++)i[o].type===s.type&&e++;return"solar"===s.type&&e?Ft[(e-1)%Ft.length]:It[s.type]}Ns(t,i){return t.name??this.hi?.states[t.entity??""]?.attributes.friendly_name??t.entity??i}ls(){const t=this.di;return!!(t.title||t.show_status||t.chips.length||t.price_entity||t.time_machine)}Ts(t){return this.di.sources.findIndex(i=>i.type===t)}zi(t){const i=this.di;if("home"===t)return{...i.home,name:i.home.name??this.wi("home"),icon:i.home.icon??"mdi:home",color:i.home.color??"var(--primary-color)"};const s="self_consumption"===t?"solar":t,e=this.Ts(s),o=e>=0?this.Es(e):{};return{entity:o.entity,tap_action:o.tap_action,name:this.wi("self_consumption"===t?"self_short":s),icon:"self_consumption"===t?"mdi:leaf":Rt[s],color:e>=0?this.As(e):It[s]}}Ds(t,i){const s=this.di,e=t=>s.sources.reduce((s,e,o)=>s+(e.type===t&&i.src[o]||0),0),o=(n=this.xs(i)).charAt(0).toUpperCase()+n.slice(1);var n;const r=i.supply>0?this.wi("self",Math.round(100*i.self)):"";switch(t){case"solar":return[this.bs(e("solar")),o||r];case"grid":{const t=i.imp-i.exp,s=Math.abs(t)<10?"grid_idle":t>0?"grid_import":"grid_export";return[this.bs(t),this.wi(s)]}case"self_consumption":return[i.supply>0?Math.round(100*i.self)+" %":"–",o];case"battery":{const t=e("battery"),i=s.sources[this.Ts("battery")]?.soc_entity,o=Math.abs(t)<10?"":this.wi(t>0?"discharging":"charging"),n=Wt(this.hi.states[i??""],this.S);return[this.bs(t),o&&n?o+" · "+n:o||n]}default:return[this.bs(i.home),r||o]}}Ps(){const t=[];return this.Ts("solar")>=0&&t.push("solar"),this.Ts("grid")>=0&&t.push("grid"),this.Ts("battery")>=0&&t.length<2&&t.push("battery"),t.push("home"),t}cs(t){const i=[];if("tile"===this.qi)i.push(...this.Ds(this.di.metric,t));else{for(const e of this.Ps())i.push(...this.Ds(e,t));const s=Math.max(t.home,1);for(const e of this.L){const o=Bt(Nt(e,t));i.push(this.bs(o),`scaleX(${Math.min(1,o/s).toFixed(3)})`)}}this.J.forEach((t,s)=>{i[s]!==this.V[s]&&(this.V[s]=i[s],"I"===t.tagName?t.style.transform=i[s]:t.textContent=i[s])}),this.rs&&"ambient"===this.di.display_mode&&Date.now()-this.At>=6e4&&(this.At=Date.now(),this._s(this.At,!0))}Os(t){const i=this.di,s=this.hi?.states??{};if(t.ci>=0){const e=i.consumers[t.ci];return{name:this.Ns(e,""),icon:e.icon??s[e.entity??""]?.attributes.icon??"mdi:flash",color:e.color??Lt[t.ci%Lt.length]}}if("g"===t.kind){const s=i.groups[t.gi];return{name:s.name??s.id,icon:s.icon??"mdi:folder-outline",color:s.color??Lt[(t.gi+5)%Lt.length]}}return"o"===t.kind?{name:this.wi("others",t.members.length),icon:"mdi:dots-horizontal-circle-outline",color:Gt}:{name:this.wi("untracked"),icon:"mdi:help-circle-outline",color:Gt}}render(){const t=this.di;if(!t)return J;const i=this.qi,s="ambient"===t.display_mode;let e=J;return"tile"===i?e=this.js(t):"mini"===i?e=this.Us():i&&this._L&&(e=this.Ws(t,this._L)),q`<ha-card
      data-st=${t.style}
      ?amb=${s}
      ?lite=${this.F}
      ?reduced=${"reduced"===this.I}
      ?fit=${"grid"===this.Vi&&"wide"===i}
      @pointerdown=${this.Ei}
      @pointerup=${this.Ti}
      >${e}</ha-card
    >`}js(t){const i=this.zi(t.metric);return q`<div
      class="tile"
      data-m=${t.metric}
      role="button"
      tabindex="0"
      style="--c:${i.color}"
      @click=${this.Ai}
      @keydown=${this.Ai}
    >
      <ha-icon icon=${i.icon}></ha-icon><span class="ml">${i.name}</span
      ><b class="mv" data-x></b><span class="tc" data-x></span>
    </div>`}Us(){return q`<div class="mm" @click=${this.Ai} @keydown=${this.Ai}>
        ${this.Ps().map(t=>{const i=this.zi(t);return q`<div
            class="mc"
            data-m=${t}
            role="button"
            tabindex="0"
            style="--c:${i.color}"
          >
            <ha-icon icon=${i.icon}></ha-icon><b class="mv" data-x></b
            ><span class="ml" data-x></span>
          </div>`})}
      </div>
      ${this.L.map(t=>{const i=this.Os(t);return q`<div class="mb" style="--c:${i.color}">
          <span>${i.name}</span><b data-x></b><i data-x></i>
        </div>`})}`}Ws(t,i){const s="compact"===this.qi,e=this.ns("sky"),o=this.ns("time_machine"),n=this.U||this.P,r=(t,i,e)=>q`<span class="chip" title=${i}
        ><ha-icon icon=${t}></ha-icon>${i&&!s?i:J}<b class=${e}></b
      ></span>`,h=(t,i)=>q`<button
        class="tb tv"
        ?on=${i}
        aria-pressed=${i}
        @click=${()=>this.Di("today"===t)}
      >
        ${this.wi(t)}
      </button>`;return q`${this.ls()?q`<div class="hd">
              <div class="tt">
                ${t.title?q`<span class="ti">${t.title}<span class="bd"></span></span>`:J}
                ${t.show_status?q`<span class="st"></span>`:J}
              </div>
              <div class="ch">
                ${s?J:t.chips.map(t=>r(t.icon??"mdi:lightning-bolt",t.name??"","cv"))}
                ${t.price_entity?r("mdi:cash-clock",this.wi("cost"),"cc"):J}
                ${t.price_entity&&!s?r("mdi:piggy-bank-outline",this.wi("saved"),"cs"):J}
                ${this.P?[h("now",!this.Vt),h("today",this.Vt)]:J}
                ${o?q`<button
                        class="tb th0"
                        title=${this.wi("history")}
                        aria-label=${this.wi("history")}
                        @click=${this.pi}
                      >
                        <ha-icon icon="mdi:history"></ha-icon>
                      </button>`:J}
                ${s?q`<button
                        class="tb"
                        title=${this.wi("expand")}
                        aria-label=${this.wi("expand")}
                        @click=${this.bi}
                      >
                        <ha-icon icon="mdi:arrow-expand"></ha-icon>
                      </button>`:J}
              </div>
            </div>`:J}
      ${e?q`<svg
              class="sky"
              off
              viewBox="0 0 ${i.w} 58"
              role="img"
              aria-label=${this.wi("sunrise")+" / "+this.wi("sunset")}
            >
              <path class="arc" d="M20 42Q${i.w/2} -26 ${i.w-20} 42" />
              <g>
                <circle class="su" r="12" opacity=".25" />
                <circle class="su" r="6.5" />
                <path class="mo" d="M2-8a8 8 0 1 0 6 12A7 7 0 0 1 2-8z" />
              </g>
              <text x="6" y="54"></text>
              <text x=${i.w-6} y="54" text-anchor="end"></text>
            </svg>`:J}
      <div class="body ${this.U?"side":""}">
        ${this.Is(t,i)}
        ${n?q`<div class="td">
                <p class="th">${this.wi("today")}</p>
                ${["solar","imported","exported","self_short","cost_today"].map(t=>q`<div class="dr">${this.wi(t)}<b class="dv">–</b></div>`)}
                <p class="tn">${this.wi("no_data")}</p>
              </div>`:J}
      </div>
      <div class="tm"></div>`}Is(t,i){const s=this.L,e="compact"===this.qi,o=s.reduce((t,i)=>t+(i.head?0:1),0),n=this.Ts("solar"),r=t.origin_tracking&&n>=0,h=r&&!e&&o<=16,a="auto"===t.performance_mode||"lite"===t.performance_mode,c=t.particles&&!this.F&&!(e&&a),l=!e&&s.length>16,d=l?1:2,p=this.Ts("grid"),u=p>=0?this.As(p):Gt,f=(t,i)=>`left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;--c:${i}`,m=(t,i,s,e,o)=>i.d?l&&"c"===e?H`<path class="f b ${o}" data-f=${t} d=${i.d} style="--c:${s}${o?`;stroke:url(#${o.includes("sf")?"gf":"gr"})`:""}"></path>`:H`<g class="f ${o}" data-f=${t} data-t=${e} style="--c:${s}"><path class="b" d=${i.d} style=${o&&!h?`stroke:url(#${o.includes("sf")?"gf":"gr"})`:J}></path>${o&&h?H`<path class="bs" d=${i.d}></path>`:J}</g>`:J,g=this.Fs!==i||c&&!this.R;let v="",y=0;const w=(t,i,s,e)=>{if(!c||!i.c)return J;const o="k"+y++;return g&&(v+=((t,i)=>{const s=i.length/2-1,e=Math.round(s/10);let o="";for(let n=0;n<=s;n++){const t=Math.min(n,s-n);o+=`${_t(100*n/s)}%{transform:translate(${_t(i[2*n])}px,${_t(i[2*n+1])}px)`+(0===t?";opacity:0":t===e?";opacity:1":"")+"}"}return`@keyframes ${t}{${o}}`})(o,((t,i=30)=>{const s=/* @__PURE__ */new Float64Array(241),e=/* @__PURE__ */new Float64Array(241),o=/* @__PURE__ */new Float64Array(241);for(let h=0;h<=240;h++){const[i,n]=$t(t,h/240);s[h]=i,e[h]=n,h&&(o[h]=o[h-1]+Math.hypot(i-s[h-1],n-e[h-1]))}const n=[];let r=1;for(let h=0;h<=i;h++){const a=o[240]*h/i;for(;r<240&&o[r]<a;)r++;const c=o[r]-o[r-1],l=c>0?(a-o[r-1])/c:0;n.push(s[r-1]+(s[r]-s[r-1])*l-t[0],e[r-1]+(e[r]-e[r-1])*l-t[1])}return n})(i.c))),Array.from({length:d},(n,r)=>q`<i
            class="pt ${e} ${r?"d2":""}"
            data-p=${t}
            style="left:${i.c[0]}px;top:${i.c[1]}px;animation-name:${o};--c:${s}"
          ></i>`)},b=t.sources.map((t,s)=>w("s"+s,i.src[s],this.As(s),"")),x=s=>H`<linearGradient id=${s} gradientUnits="userSpaceOnUse" x1=${i.gx1} x2=${i.gx2} y1="0" y2="0">${t.sources.map((t,i)=>H`<stop style="stop-color:${this.As(i)}"></stop><stop style="stop-color:${this.As(i)}"></stop>`)}</linearGradient>`,$=s.map((i,s)=>{const e=i.ci>=0&&t.consumers[i.ci].solar_first;return{row:i,i:s,...this.Os(i),cls:r?e?"og sf":"og":""}}),_=this.ns("sparklines")&&!this.P,k=l?[]:$.map(t=>w(t.row.id,i.rows[t.i],t.color,t.cls&&"og"));return g&&(this.Fs=i,this.R=v),q`<div
      class="stage ${e?"cm":""} ${this.P?"cp":""} ${h?"sx":""} ${l?"dense":""} ${_?"spk":""} ${c?"":"nop"}"
      style="width:${i.w}px;height:${i.h}px;--so:${n>=0?this.As(n):Gt};--gc:${u}"
      @click=${this._i}
      @keydown=${this.Pi}
      @pointerdown=${this.Ci}
      @pointerup=${this.Ni}
      @pointercancel=${this.Ni}
      @pointerover=${this.Oi}
      @pointerleave=${this.Wi}
      @focusin=${this.Ui}
      @focusout=${this.Wi}
    >
      <svg class="fl" width=${i.w} height=${i.h} aria-hidden="true">
        ${r&&!h?H`<defs>${x("gr")}${x("gf")}</defs>`:J}
        ${t.sources.map((t,s)=>m("s"+s,i.src[s],this.As(s),t.type,""))}
        ${$.map(t=>m(t.row.id,i.rows[t.i],t.color,"c",t.cls))}
        <circle class="rb" cx=${i.hx} cy=${i.hy} r=${i.r-3}></circle>
        <g transform="rotate(-90 ${i.hx} ${i.hy})">
          ${t.sources.map((t,s)=>H`<circle class="rg" cx=${i.hx} cy=${i.hy} r=${i.r-3} pathLength="100" style="stroke:${this.As(s)}"></circle>`)}
        </g>
      </svg>
      <style class="kf"></style>
      ${b}${k}
      ${t.sources.map((t,s)=>{const e=this.Ns(t.name?t:{},this.wi(t.type));return q`<div
          class="n ns"
          data-n=${"s"+s}
          data-l=${e}
          role="button"
          tabindex="0"
          style=${f(i.src[s],this.As(s))}
        >
          <ha-icon icon=${t.icon??Rt[t.type]}></ha-icon><span class="nm">${e}</span
          ><span class="v"></span>${t.soc_entity||t.forecast_entity?q`<span class="s2"></span>`:J}
        </div>`})}
      <div
        class="n nh"
        data-n="h"
        data-l=${t.home.name??this.wi("home")}
        role="button"
        tabindex="0"
        style=${f({x:i.hx-i.r,y:i.hy-i.r,w:2*i.r,h:2*i.r,d:""},t.home.color??"var(--primary-color)")}
      >
        <ha-icon icon=${t.home.icon??"mdi:home"}></ha-icon><span class="v"></span
        ><span class="s2"></span>
      </div>
      ${$.map(({row:s,i:o,name:n,color:r,icon:h})=>{const a=s.ci>=0?t.consumers[s.ci]:void 0;return q`<div
          class="n nc ${s.head?"head":""}"
          data-n=${s.id}
          data-i=${o}
          data-l=${n}
          ?data-k=${_&&!s.head&&"u"!==s.kind}
          role="button"
          tabindex="0"
          aria-expanded=${s.members&&!e?String(s.head):J}
          style=${f(i.rows[o],r)}
        >
          <ha-icon icon=${s.head?"mdi:chevron-down":h}></ha-icon
          ><span class="nm">${n}</span>${s.head||l||e&&!this.P&&!a?.secondary_entity?J:q`<span class="s2"></span>`}<span class="v"></span>${a?.control_entity&&!e?q`<button
                  class="ct"
                  data-c=${s.ci}
                  title=${this.wi("control")}
                  aria-label=${this.wi("control")+": "+n}
                >
                  <ha-icon icon="mdi:power"></ha-icon>
                </button>`:J}
        </div>`})}
    </div>`}updated(){const t=this.renderRoot,i=i=>Array.from(t.querySelectorAll(i));this.dt=t.querySelector("ha-card"),this.ut=t.querySelector(".stage");const s=t.querySelector(".kf");if(s&&s.textContent!==this.R&&(s.textContent=this.R),this.zt=null,this.J=i("[data-x]"),this.V=[],this.vt=this.bt=this.Mt="",this.xt="\0",this.At=0,this.It=!0,"mini"===this.qi||"tile"===this.qi)return this.H=[],void(this.rs&&this.cs(this.rs));const e=/* @__PURE__ */new Map;for(const h of i("[data-f]"))e.set(h.dataset.f,h);const o=/* @__PURE__ */new Map;for(const h of i("[data-p]")){const t=o.get(h.dataset.p);t?t.push(h):o.set(h.dataset.p,[h]),h.removeAttribute("on")}const n=new Map(this.H.map(t=>[t.id,t.cur])),r=!!this.ut?.classList.contains("dense");this.H=i("[data-n]").map(t=>{const i=t.dataset.n,s="h"===i?1:"s"===i[0]?0:2,h=n.get(i)??0;return t.removeAttribute("on"),e.get(i)?.removeAttribute("on"),{id:i,kind:s,i:Number(2===s?t.dataset.i:i.slice(1)),name:t.dataset.l??"",el:t,v:t.querySelector(".v"),s:t.querySelector(".s2")??(r&&2===s?t.querySelector(".nm"):null),sa:r&&2===s,f:e.get(i)??null,p:o.get(i)??[],sp:t.hasAttribute("data-k"),c:t.querySelector(".ct"),cur:h,from:h,to:h,na:!1,fresh:!n.has(i),txt:"",aria:"",w:-1,lv:-1,bits:-1,sub:null,cref:null}}),this.ut?.removeAttribute("hl"),this.ut?.toggleAttribute("paused",!this.it),this.ft=i("linearGradient").map(t=>Array.from(t.children)),this.gt=i(".rg"),this.yt=t.querySelector(".st"),this.wt=t.querySelector(".bd"),this.$t=i(".cv").map(t=>({el:t,ref:null})),this._t=t.querySelector(".cc"),this.kt=t.querySelector(".cs"),this.St=t.querySelector(".sky"),this.Yt=i(".dv"),!this.P&&this.Vt&&(this.Vt=!1),this.dt?.toggleAttribute("today",this.Vt),this.vs(),this.rs&&this._L&&(this.ds(this.rs,!1),this.si())}};Yt.styles=jt;var Zt,Kt=/solar|pv/,Qt=/grid/;function ti(t,i){const s=i.startsWith("sensor.")?t.states[i]:void 0;if(!s||"power"!==s.attributes.device_class)return null;const e=Kt.test(i)?"solar":Qt.test(i)?"grid":void 0;return e?{config:{type:"custom:powerweave-card",sources:[{type:e,entity:i}],consumers:[]}}:null}customElements.get("powerweave-card")||(customElements.define("powerweave-card",Yt),((Zt=window).customCards??(Zt.customCards=[])).push({type:"powerweave-card",name:"PowerWeave",description:"Power flow with unlimited consumers, origin tracking and a time machine",preview:!0,documentationURL:"https://github.com/horizonteroot/powerweave-card",getEntitySuggestion:ti}),console.info("%c POWERWEAVE %c v0.2.6 ","background:#006fff;color:#fff",""));export{Yt as PowerWeaveCard,ti as suggest};