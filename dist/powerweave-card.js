var t,i=globalThis,s=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,e=Symbol(),o=/* @__PURE__ */new WeakMap,r=class{constructor(t,i,s){if(this._$cssResult$=!0,s!==e)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=i}get styleSheet(){let t=this.o;const i=this.t;if(s&&void 0===t){const s=void 0!==i&&1===i.length;s&&(t=o.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&o.set(i,t))}return t}toString(){return this.cssText}},n=(t,...i)=>{const s=1===t.length?t[0]:i.reduce((i,s,e)=>i+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[e+1],t[0]);return new r(s,t,e)},h=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let i="";for(const s of t.cssRules)i+=s.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,e))(i)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,f=globalThis,m=f.trustedTypes,g=m?m.emptyScript:"",v=f.reactiveElementPolyfillSupport,y=(t,i)=>t,b={toAttribute(t,i){switch(i){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,i){let s=t;switch(i){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},w=(t,i)=>!a(t,i),x={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:w};(t=Symbol).metadata??(t.metadata=Symbol("metadata")),f.litPropertyMetadata??(f.litPropertyMetadata=/* @__PURE__ */new WeakMap);var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,i=x){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(t,i),!i.noAccessor){const s=Symbol(),e=this.getPropertyDescriptor(t,s,i);void 0!==e&&c(this.prototype,t,e)}}static getPropertyDescriptor(t,i,s){const{get:e,set:o}=l(this.prototype,t)??{get(){return this[i]},set(t){this[i]=t}};return{get:e,set(i){const r=e?.call(this);o?.call(this,i),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,i=[...d(t),...p(t)];for(const s of i)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const i=litPropertyMetadata.get(t);if(void 0!==i)for(const[t,s]of i)this.elementProperties.set(t,s)}this._$Eh=/* @__PURE__ */new Map;for(const[i,s]of this.elementProperties){const t=this._$Eu(i,s);void 0!==t&&this._$Eh.set(t,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const i=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)i.unshift(h(t))}else void 0!==t&&i.push(h(t));return i}static _$Eu(t,i){const s=i.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=/* @__PURE__ */new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=/* @__PURE__ */new Set)).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=/* @__PURE__ */new Map,i=this.constructor.elementProperties;for(const s of i.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(s)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of e){const e=document.createElement("style"),o=i.litNonce;void 0!==o&&e.setAttribute("nonce",o),e.textContent=s.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,i,s){this._$AK(t,s)}_$ET(t,i){const s=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,s);if(void 0!==e&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:b).toAttribute(i,s.type);this._$Em=t,null==o?this.removeAttribute(e):this.setAttribute(e,o),this._$Em=null}}_$AK(t,i){const s=this.constructor,e=s._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=s.getPropertyOptions(e),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=e;const r=o.fromAttribute(i,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null}}requestUpdate(t,i,s,e=!1,o){if(void 0!==t){const r=this.constructor;if(!1===e&&(o=this[t]),s??(s=r.getPropertyOptions(t)),!((s.hasChanged??w)(o,i)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,i,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,i,{useDefault:s,reflect:e,wrapped:o},r){s&&!(this._$Ej??(this._$Ej=/* @__PURE__ */new Map)).has(t)&&(this._$Ej.set(t,r??i??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||s||(i=void 0),this._$AL.set(t,i)),!0===e&&this._$Em!==t&&(this._$Eq??(this._$Eq=/* @__PURE__ */new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[t,i]of this._$Ep)this[t]=i;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[i,s]of t){const{wrapped:t}=s,e=this[i];!0!==t||this._$AL.has(i)||void 0===e||this.C(i,void 0,s,e)}}let t=!1;const i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(i)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(i)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=/* @__PURE__ */new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[y("elementProperties")]=/* @__PURE__ */new Map,$[y("finalized")]=/* @__PURE__ */new Map,v?.({ReactiveElement:$}),(f.reactiveElementVersions??(f.reactiveElementVersions=[])).push("2.1.2");var _=globalThis,k=t=>t,M=_.trustedTypes,S=M?M.createPolicy("lit-html",{createHTML:t=>t}):void 0,z="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+A,N=`<${C}>`,E=document,T=()=>E.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,D=Array.isArray,O="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,I=/>/g,W=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,L=/"/g,F=/^(?:script|style|textarea|title)$/i,G=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),X=G(1),Y=G(2),H=(G(3),Symbol.for("lit-noChange")),q=Symbol.for("lit-nothing"),B=/* @__PURE__ */new WeakMap,J=E.createTreeWalker(E,129);function V(t,i){if(!D(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(i):i}var Z=(t,i)=>{const s=t.length-1,e=[];let o,r=2===i?"<svg>":3===i?"<math>":"",n=j;for(let h=0;h<s;h++){const i=t[h];let s,a,c=-1,l=0;for(;l<i.length&&(n.lastIndex=l,a=n.exec(i),null!==a);)l=n.lastIndex,n===j?"!--"===a[1]?n=U:void 0!==a[1]?n=I:void 0!==a[2]?(F.test(a[2])&&(o=RegExp("</"+a[2],"g")),n=W):void 0!==a[3]&&(n=W):n===W?">"===a[0]?(n=o??j,c=-1):void 0===a[1]?c=-2:(c=n.lastIndex-a[2].length,s=a[1],n=void 0===a[3]?W:'"'===a[3]?L:R):n===L||n===R?n=W:n===U||n===I?n=j:(n=W,o=void 0);const d=n===W&&t[h+1].startsWith("/>")?" ":"";r+=n===j?i+N:c>=0?(e.push(s),i.slice(0,c)+z+i.slice(c)+A+d):i+A+(-2===c?h:d)}return[V(t,r+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]},K=class t{constructor({strings:i,_$litType$:s},e){let o;this.parts=[];let r=0,n=0;const h=i.length-1,a=this.parts,[c,l]=Z(i,s);if(this.el=t.createElement(c,e),J.currentNode=this.el.content,2===s||3===s){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=J.nextNode())&&a.length<h;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(z)){const i=l[n++],s=o.getAttribute(t).split(A),e=/([.?@])?(.*)/.exec(i);a.push({type:1,index:r,name:e[2],strings:s,ctor:"."===e[1]?et:"?"===e[1]?ot:"@"===e[1]?rt:st}),o.removeAttribute(t)}else t.startsWith(A)&&(a.push({type:6,index:r}),o.removeAttribute(t));if(F.test(o.tagName)){const t=o.textContent.split(A),i=t.length-1;if(i>0){o.textContent=M?M.emptyScript:"";for(let s=0;s<i;s++)o.append(t[s],T()),J.nextNode(),a.push({type:2,index:++r});o.append(t[i],T())}}}else if(8===o.nodeType)if(o.data===C)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=o.data.indexOf(A,t+1));)a.push({type:7,index:r}),t+=A.length-1}r++}}static createElement(t,i){const s=E.createElement("template");return s.innerHTML=t,s}};function Q(t,i,s=t,e){if(i===H)return i;let o=void 0!==e?s._$Co?.[e]:s._$Cl;const r=P(i)?void 0:i._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,s,e)),void 0!==e?(s._$Co??(s._$Co=[]))[e]=o:s._$Cl=o),void 0!==o&&(i=Q(t,o._$AS(t,i.values),o,e)),i}var tt=class{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??E).importNode(i,!0);J.currentNode=e;let o=J.nextNode(),r=0,n=0,h=s[0];for(;void 0!==h;){if(r===h.index){let i;2===h.type?i=new it(o,o.nextSibling,this,t):1===h.type?i=new h.ctor(o,h.name,h.strings,this,t):6===h.type&&(i=new nt(o,this,t)),this._$AV.push(i),h=s[++n]}r!==h?.index&&(o=J.nextNode(),r++)}return J.currentNode=E,e}p(t){let i=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++}},it=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=Q(this,t,i),P(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==H&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>D(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=K.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else{const t=new tt(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t}}_$AC(t){let i=B.get(t.strings);return void 0===i&&B.set(t.strings,i=new K(t)),i}k(i){D(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let e,o=0;for(const r of i)o===s.length?s.push(e=new t(this.O(T()),this.O(T()),this,this.options)):e=s[o],e._$AI(r),o++;o<s.length&&(this._$AR(e&&e._$AB.nextSibling,o),s.length=o)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){const i=k(t).nextSibling;k(t).remove(),t=i}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}},st=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(/* @__PURE__ */new String),this.strings=s):this._$AH=q}_$AI(t,i=this,s,e){const o=this.strings;let r=!1;if(void 0===o)t=Q(this,t,i,0),r=!P(t)||t!==this._$AH&&t!==H,r&&(this._$AH=t);else{const e=t;let n,h;for(t=o[0],n=0;n<o.length-1;n++)h=Q(this,e[s+n],i,n),h===H&&(h=this._$AH[n]),r||(r=!P(h)||h!==this._$AH[n]),h===q?t=q:t!==q&&(t+=(h??"")+o[n+1]),this._$AH[n]=h}r&&!e&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},et=class extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}},ot=class extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}},rt=class extends st{constructor(t,i,s,e,o){super(t,i,s,e,o),this.type=5}_$AI(t,i=this){if((t=Q(this,t,i,0)??q)===H)return;const s=this._$AH,e=t===q&&s!==q||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==q&&(s===q||e);e&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},nt=class{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}};(0,_.litHtmlPolyfillSupport)?.(K,it),(_.litHtmlVersions??(_.litHtmlVersions=[])).push("3.3.3");var ht=globalThis,at=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const i=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=i.firstChild),i}update(t){const i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,i,s)=>{const e=s?.renderBefore??i;let o=e._$litPart$;if(void 0===o){const t=s?.renderBefore??null;e._$litPart$=o=new it(i.insertBefore(T(),t),t,void 0,s??{})}return o._$AI(t),o})(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};function ct(t,i,s){t.dispatchEvent(new CustomEvent(i,{detail:s,bubbles:!0,composed:!0}))}function lt(t,i,s){const e=s?i.hold_action:i.tap_action,o=e?.action??"more-info";if("none"!==o){if("more-info"===o){const s=e?.entity??i.entity;return void(s&&ct(t,"hass-more-info",{entityId:s}))}ct(t,"hass-action",{config:{entity:i.entity,tap_action:e,hold_action:e},action:s?"hold":"tap"})}}at._$litElement$=!0,at.finalized=!0,ht.litElementHydrateSupport?.({LitElement:at}),(0,ht.litElementPolyfillSupport)?.({LitElement:at}),(ht.litElementVersions??(ht.litElementVersions=[])).push("4.2.2");var dt={layout:"auto",orientation:"auto",compact_width:440,metric:"home",performance_mode:"auto",display_mode:"normal",style:"aurora",focus:!1,moments:!0,confetti:!0,pulse_threshold:1e3,show_status:!0,max_visible:8,min_power:0,show_untracked:!0,untracked_min_power:10,sort_by_power:!0,sort_hysteresis:15,sort_hold:10,kilo_threshold:1e3,watt_decimals:0,kilo_decimals:1,flow_min_width:1.5,flow_max_width:14,particles:!0,particle_duration_min:1.2,particle_duration_max:6,particle_reference_power:5e3,origin_tracking:!0,origin_model:"proportional",sky:!0,sun_entity:"sun.sun",sparklines:!0,time_machine:!0,update_interval:500,smoothing:300},pt=["solar","grid","battery","generator"];function ut(t,i){if(null==t)return[];if(!Array.isArray(t))throw new Error(`"${i}" must be a list`);return t.filter(t=>t&&"object"==typeof t)}var ft=(t,i,s)=>Math.min(s,Math.max(i,t)),mt=t=>Math.round(10*t)/10,gt=(t,i,s,e)=>{const o=mt((t+s)/2);return`M${mt(t)} ${mt(i)}C${o} ${mt(i)} ${o} ${mt(e)} ${mt(s)} ${mt(e)}`},vt=(t,i,s,e)=>{const o=mt((i+e)/2);return`M${mt(t)} ${mt(i)}C${mt(t)} ${o} ${mt(s)} ${o} ${mt(s)} ${mt(e)}`},yt=(t,i,s)=>i>1?2*(t/(i-1)-.5)*s:0,bt={home:"Home",solar:"Solar",grid:"Grid",battery:"Battery",generator:"Generator",others:"Others ({0})",untracked:"Untracked",unavailable:"Unavailable",self:"Self-sufficiency {0} %",importing:"importing {0}",exporting:"exporting {0}",pct_solar:"{0} % solar",forecast:"Forecast {0}",cost:"Cost now",saved:"Saved today",per_hour:"{0}/h",history:"Time machine",play:"Play the day",pause:"Pause",live:"Live",no_history:"No history available",sunrise:"Sunrise",sunset:"Sunset",expand:"Open the full view",close:"Close",now:"Now",today:"Today",imported:"Imported",exported:"Exported",self_short:"Self-consumption",cost_today:"Cost",outage:"Grid outage",all_solar:"100 % solar",grid_export:"Exporting",grid_import:"Importing",grid_idle:"Idle",charging:"Charging",discharging:"Discharging",control:"Switch",confirm:"Switch {0}?",energy_today:"Today",more_info:"More info"},wt={en:bt,es:{home:"Casa",solar:"Solar",grid:"Red",battery:"Batería",generator:"Generador",others:"Otros ({0})",untracked:"Sin medir",unavailable:"No disponible",self:"Autosuficiencia {0} %",importing:"importando {0}",exporting:"exportando {0}",pct_solar:"{0} % solar",forecast:"Previsión {0}",cost:"Coste actual",saved:"Ahorro de hoy",per_hour:"{0}/h",history:"Máquina del tiempo",play:"Reproducir el día",pause:"Pausa",live:"En vivo",no_history:"No hay histórico disponible",sunrise:"Amanecer",sunset:"Atardecer",expand:"Abrir la vista completa",close:"Cerrar",now:"Ahora",today:"Hoy",imported:"Importado",exported:"Exportado",self_short:"Autoconsumo",cost_today:"Coste",outage:"Corte de red",all_solar:"100 % solar",grid_export:"Exportando",grid_import:"Importando",grid_idle:"En reposo",charging:"Cargando",discharging:"Descargando",control:"Interruptor",confirm:"¿Conmutar {0}?",energy_today:"Hoy",more_info:"Más información"}},xt=t=>t>0?t:0;function $t(t,i){const s=t.sources,e=s.map(t=>((t,i)=>{const s=(t,s)=>(t?Math.max(0,i(t)):0)-(s?Math.max(0,i(s)):0);if("grid"===t.type&&(t.import_entity||t.export_entity))return s(t.import_entity,t.export_entity);if("battery"===t.type&&(t.discharge_entity||t.charge_entity))return s(t.discharge_entity,t.charge_entity);const e=i(t.entity)*(t.invert?-1:1);return"solar"===t.type||"generator"===t.type?Math.max(0,e):e})(t,i)),o=e.map(xt);let r=0,n=0,h=0,a=0;for(let y=0;y<e.length;y++){const t=e[y];isNaN(t)||(h+=t,a+=o[y],"grid"===s[y].type&&(t>0?r+=t:n-=t))}const c=t.home.entity?i(t.home.entity):NaN,l=Math.max(0,isNaN(c)?h:c);let d=0,p=0;const u=t.consumers.map(t=>{const s=Math.max(0,i(t.entity)*(t.invert?-1:1));return s>0&&(d+=s,t.solar_first&&(p+=s)),s}),f=((t,i,s,e,o)=>{const r=t.length,n=new Array(r).fill(0);let h=0,a=0;for(let f=0;f<r;f++)h+=t[f],i[f]&&(a+=t[f]);if(h<=0)return{rest:n,first:n,home:n};const c=o?Math.min(xt(e),xt(s)):0,l=Math.min(c,a),d=h-l;for(let f=0;f<r;f++){const s=i[f]&&a>0?t[f]*(1-l/a):t[f];n[f]=d>0?s/d:0}if(c<=0)return{rest:n,first:n,home:n};const p=l/c,u=n.map((s,e)=>(i[e]&&a>0?p*t[e]/a:0)+(1-p)*s);return{rest:n,first:u,home:n.map((t,i)=>s>0?(u[i]*c+t*(s-c))/s:t)}})(o,s.map(t=>"solar"===t.type),l,p,"priority"===t.origin_model);let m=0,g=0,v=0;for(let y=0;y<e.length;y++){const t=s[y].type;"solar"!==t&&"battery"!==t||(m+=f.home[y]),"solar"===t&&(g+=f.rest[y],v+=f.first[y])}return{src:e,cons:u,home:l,tracked:d,untracked:Math.max(0,l-d),imp:r,exp:n,supply:a,mix:f,self:Math.min(1,m),solarRest:g,solarFirst:v}}function _t(t){const i=new Date(t);return`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`}function kt(t){if(!t)return NaN;const i=Number(t.state);return/\/MWh/i.test(t.attributes?.unit_of_measurement??"")?i/1e3:i}var Mt=class{constructor(t=.15,i=1e4,s=5){this.pct=t,this.hold=i,this.floor=s,this.order=[],this.since=/* @__PURE__ */new Map}update(t,i,s){const e=new Set(t);let o=this.order.filter(t=>e.has(t)),r=o.length!==this.order.length;const n=()=>{const s=new Map(t.map(t=>[t,i(t)||0]));o=[...t].sort((t,i)=>s.get(i)-s.get(t)),this.since.clear(),r=!0};if(o.length!==t.length)n();else{let t=!1;const e=/* @__PURE__ */new Set;for(let r=0;r+1<o.length;r++){const n=i(o[r])||0,h=i(o[r+1])||0;if(h-n>Math.max(this.floor,this.pct*h)){const i=o[r]+"|"+o[r+1];e.add(i);let n=this.since.get(i);void 0===n&&this.since.set(i,n=s),s-n>=this.hold&&(t=!0)}}for(const i of this.since.keys())e.has(i)||this.since.delete(i);t&&n()}return this.order=o,r}},St=t=>t>0?t:0;function zt(t,i){if(t.ci>=0)return i.cons[t.ci];if("u"===t.kind)return i.untracked;let s=0;for(const e of t.members)s+=St(i.cons[e]);return s}function At(t){let i="";for(const s of t)i+=s.id+(s.head?"^":"")+("o"===s.kind?s.members.length:"")+",";return i}var Ct=class{constructor(t){this.cfg=t,this.subs=/* @__PURE__ */new Map,this.shown=/* @__PURE__ */new Set,this.untracked=!1,this.top=this.sorter()}sorter(){return new Mt(this.cfg.sort_hysteresis/100,1e3*this.cfg.sort_hold)}sorted(t,i,s,e){return this.cfg.sort_by_power?(t.update(i,s,e),t.order):i}build(t,i,s,e=0){const o=this.cfg,r=t.cons,n=o.groups.map(()=>[]),h=[];o.groupOf.forEach((t,i)=>{t<0?h.push("c"+i):n[t].push(i)}),n.forEach((t,i)=>{t.length&&h.push("g"+i)});const a=t=>Number(t.slice(1)),c=t=>St(r[a(t)]),l=t=>"g"===t[0]?(t=>t.reduce((t,i)=>t+St(r[i]),0))(n[a(t)]):c(t),d=(t,i)=>({id:"c"+t,kind:"c",ci:t,gi:o.groupOf[t],members:null,child:i,head:!1}),p=e||o.max_visible,u=[],f=[],m=/* @__PURE__ */new Set;let g=0;for(const y of this.sorted(this.top,h,l,s)){const t=a(y);if("g"===y[0]){if(e&&g>=p){f.push(...n[t]);continue}const r=!e&&(i[y]??!o.groups[t].collapsed);if(u.push({id:y,kind:"g",ci:-1,gi:t,members:n[t],child:!1,head:r}),g++,r){let i=this.subs.get(t);i||this.subs.set(t,i=this.sorter());const e=n[t].map(t=>"c"+t);for(const t of this.sorted(i,e,c,s))u.push(d(a(t),!0))}continue}const h=o.min_power*(this.shown.has(t)?.85:1);g<p&&St(r[t])>=h?(u.push(d(t,!1)),m.add(t),g++):f.push(t)}if(this.shown=m,1===f.length)u.push(d(f[0],!1));else if(f.length){const t=!e&&!!i.o;if(u.push({id:"o",kind:"o",ci:-1,gi:-1,members:f,child:!1,head:t}),t)for(const i of f)u.push(d(i,!0))}const v=o.untracked_min_power*(this.untracked?.5:1);return this.untracked=o.show_untracked&&t.untracked>=v&&t.untracked>0,this.untracked&&u.push({id:"u",kind:"u",ci:-1,gi:-1,members:null,child:!1,head:!1}),u}},Nt=864e5,Et=(t,i)=>i+((t-i)%Nt+Nt)%Nt;function Tt(t){let i=0;for(let e=0;e<60;e++){const s=t(e);s>i&&(i=s)}if(i<=0)return"inset(100%)";let s="0% 100%";for(let e=0;e<60;e++){const o=t(e);s+=`,${Math.round(e/59*1e3)/10}% ${Math.round(100-(o>0?o:0)/i*90)}%`}return`polygon(${s},100% 100%)`}var Pt=n`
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

  /* Particles: the element moves along one axis, its dot along the other. The
     easing of the dot is the exact shape of the flow curve. */
  .pt {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
    animation: px var(--d, 3s) linear infinite;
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
    animation: py var(--d, 3s) cubic-bezier(0.5, 0, 0.5, 1) infinite;
  }
  .pt.og::before {
    background: var(--primary-text-color);
  }
  .pt.vy {
    animation-name: pyl;
  }
  .pt.vy::before {
    animation-name: pxe;
  }
  .pt.d2,
  .pt.d2::before {
    animation-delay: calc(var(--d, 3s) / -2);
  }
  .pt[rev],
  .pt[rev]::before {
    animation-direction: reverse;
  }
  .stage[paused] .pt,
  .stage[paused] .pt::before {
    animation-play-state: paused;
  }
  .pt[off],
  .nop .pt {
    display: none;
  }
  @keyframes px {
    0% {
      transform: translateX(0);
      opacity: 0;
    }
    10% {
      transform: translateX(calc(var(--dx) * 0.1));
      opacity: 1;
    }
    90% {
      transform: translateX(calc(var(--dx) * 0.9));
      opacity: 1;
    }
    100% {
      transform: translateX(var(--dx));
      opacity: 0;
    }
  }
  @keyframes py {
    to {
      transform: translateY(var(--dy));
    }
  }
  @keyframes pyl {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    10% {
      transform: translateY(calc(var(--dy) * 0.1));
      opacity: 1;
    }
    90% {
      transform: translateY(calc(var(--dy) * 0.9));
      opacity: 1;
    }
    100% {
      transform: translateY(var(--dy));
      opacity: 0;
    }
  }
  @keyframes pxe {
    to {
      transform: translateX(var(--dx));
    }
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
  .cm:not(.cp) .nc .v {
    grid-column: 2;
    grid-row: auto;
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
`,Dt={mW:.001,W:1,kW:1e3,MW:1e6,GW:1e9};function Ot(t,i="."){if(!t)return"";const s=Number(t.state);if(""===t.state||isNaN(s))return t.state;const e=Math.abs(s),o=s.toFixed(e>=100?0:e>=10?1:2),r=t.attributes?.unit_of_measurement;return("."===i?o:o.replace(".",i))+(r?" "+r:"")}var jt={solar:"var(--energy-solar-color,#ff9800)",grid:"var(--energy-grid-consumption-color,#488fc2)",battery:"var(--energy-battery-out-color,#4db6ac)",generator:"var(--energy-gas-color,#8e021b)"},Ut=["#ffc94d","#ff7043","#ffe082"],It={solar:"mdi:solar-power-variant",grid:"mdi:transmission-tower",battery:"mdi:battery",generator:"mdi:engine"},Wt=["#4f8cff","#f2a33a","#3fbf8f","#e5687a","#9b7bea","#3bb7c9","#d98b4f","#7fb84a","#d06fc0","#8a94a6"],Rt="var(--disabled-text-color,#9e9e9e)",Lt=3e5,Ft=[[0,0],[1,0],[1,1],[2,1],[2,2],[1,2],[0,1]],Gt=t=>t>0?t:0,Xt=t=>console.warn("PowerWeave: history is not available",t);function Yt(t){try{const i=localStorage.getItem(t);return i?JSON.parse(i):void 0}catch{return}}function Ht(t,i){try{localStorage.setItem(t,JSON.stringify(i))}catch{}}var qt,Bt=class extends at{constructor(...t){super(...t),this.M=[],this.S=".",this.A=0,this.N=0,this.P=0,this.D=!1,this.U=!1,this.I=!1,this.R=[],this.L="",this.F={},this.G=[],this.X=1,this.Y=[],this.H=[],this.q=!1,this.B=0,this.J=0,this.V=0,this.Z=0,this.K=!1,this.tt=!0,this.it=0,this.st=null,this.et=null,this.ot=[],this.rt=[],this.nt="",this.ht=null,this.ct=null,this.lt="",this.dt="",this.ut=[],this.ft=null,this.gt=null,this.vt="",this.yt=null,this.bt=0,this.wt=null,this.xt=0,this.$t=!1,this._t=0,this.kt=0,this.Mt=0,this.St=0,this.zt=[],this.At=[],this.Ct=0,this.Nt=0,this.Et=!1,this.Tt=!1,this.Pt="",this.Dt=0,this.Ot=!1,this.jt=/* @__PURE__ */new Map,this.Ut=0,this.It=-1,this.Wt=!1,this.Rt=!1,this.Lt=0,this.Ft=[],this.Gt=()=>{const t=this.isConnected&&this.tt&&!document.hidden;if(t!==this.K){if(this.K=t,this.et?.toggleAttribute("paused",!t),t)return this.q&&this.Xt(),void this.Yt();clearTimeout(this.B),this.B=0,this.Ht?.pause(),this.J&&(cancelAnimationFrame(this.J),this.J=0,this.qt(1))}},this.Bt=t=>{return t&&(i=this.Jt.states[t])&&""!==i.state&&null!=i.state?Number(i.state)*(Dt[i.attributes?.unit_of_measurement]??1):NaN;var i},this.Vt=t=>{const i=t?this.jt.get(t):void 0;return i?i[this.It]:NaN},this.Zt=t=>{const i=Math.min(1,Math.max(0,(t-this.V)/this.Kt.smoothing));this.qt(i*(2-i)),this.J=i<1&&this.K?requestAnimationFrame(this.Zt):0},this.Qt=async()=>{if(this.Wt)return void this.ti();const t=this.renderRoot.querySelector(".tm");if(t&&this.Kt){this.Wt=!0,this.renderRoot.querySelector(".tb.th0")?.setAttribute("on",""),Date.now()-this.Ut>Lt&&(this.ii=void 0);try{const[i,s]=await Promise.all([import("./powerweave-timemachine-CZmlvdIU.js"),this.si()]);if(!this.Wt)return;this.Ht?.destroy(),this.Ht=i.mount(t,this.ei(s))}catch(i){Xt(i),this.Wt&&(t.textContent=this.oi("no_history"))}}},this.ri=async()=>{if(!this.ni&&this.hi&&this.Jt)try{const t=await(import("./powerweave-dialog-Ca6h8Fvq.js"));this.ni=t.openDialog({...this.hi,layout:"wide",display_mode:"normal"},this.Jt,this.oi("close"),()=>this.ni=void 0)}catch(t){console.warn("PowerWeave: the detail view could not be opened",t)}},this.ai=t=>{const i=t.target.closest(".ct");this.$t?this.$t=!1:i?this.li(Number(i.dataset.c)):this.di(this.pi(t),!1)},this.ui=t=>{const i=t.target.closest("[data-m]"),s=t.key;!i||s&&"Enter"!==s&&" "!==s||lt(i,this.fi(i.dataset.m),!1)},this.mi=t=>{const i=this.pi(t);clearTimeout(this.xt),this.$t=!1,i&&!t.target.closest(".ct")&&(this.xt=window.setTimeout(()=>{this.$t=!0,this.di(i,!0)},500))},this.yi=()=>clearTimeout(this.xt),this.bi=t=>{this._t=t.clientX,this.kt=t.clientY},this.wi=t=>{const i=t.clientX-this._t;this.D&&Math.abs(i)>60&&Math.abs(t.clientY-this.kt)<40&&(clearTimeout(this.xt),this.$t=!0,this.xi(i<0))},this.$i=t=>{const i=this.pi(t);if(!i||t.target.closest(".ct"))return;const s={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.key];if(s)this.G[this.G.findIndex(t=>t.id===i)+s]?.el.focus();else{if("Enter"!==t.key&&" "!==t.key)return;this.di(i,!1)}t.preventDefault()},this._i=t=>{"touch"!==t.pointerType&&this.ki(this.pi(t)??null)},this.Mi=t=>this.ki(this.pi(t)??null),this.Si=()=>this.ki(null)}static async getConfigElement(){return(await(import("./powerweave-editor-lDTr4XrC.js"))).define({LitElement:at,html:X,css:n,nothing:q},dt),document.createElement("powerweave-card-editor")}static getStubConfig(t){const i=Object.keys(t.states).filter(i=>i.startsWith("sensor.")&&"power"===t.states[i].attributes.device_class),s=i.find(t=>/solar|pv/.test(t)),e=i.find(t=>/grid/.test(t)),o=[];return s&&o.push({type:"solar",entity:s}),e&&o.push({type:"grid",entity:e}),{type:"custom:powerweave-card",title:"Power",sources:o,consumers:i.filter(t=>t!==s&&t!==e).slice(0,5).map(t=>({entity:t}))}}setConfig(t){const i=(t=>{if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const i={...dt},s=i;for(const[h,a]of Object.entries(t))null!=a&&(s[h]=a);"extended"===i.layout&&(i.layout="wide"),i.auto={};for(const h of["sky","sparklines","time_machine"])i.auto[h]=null==t[h];i.sources=ut(t.sources,"sources"),i.consumers=ut(t.consumers,"consumers"),i.groups=ut(t.groups,"groups"),i.chips=ut(t.chips,"chips"),i.home=t.home&&"object"==typeof t.home?t.home:{};for(const h of i.sources)if(!pt.includes(h.type))throw new Error(`Unknown source type "${h.type}"`);const e=/* @__PURE__ */new Set,o=/* @__PURE__ */new Set,r=(t,i)=>{i&&"string"==typeof i&&t.add(i)};for(const h of i.sources){for(const t of[h.entity,h.import_entity,h.export_entity,h.charge_entity,h.discharge_entity,h.forecast_entity])r(e,t);r(o,h.soc_entity),r(o,h.outage_entity)}r(e,i.home.entity);for(const h of i.consumers)r(e,h.entity),r(o,h.secondary_entity),r(o,h.control_entity);for(const h of i.chips)r(o,h.entity);r(o,i.price_entity),r(o,i.export_price_entity),i.sky&&r(o,i.sun_entity),i.history=[...e],i.entities=[.../* @__PURE__ */new Set([...e,...o])];const n=i.groups.map(t=>t.id);return i.groupOf=i.consumers.map(t=>t.group?n.indexOf(t.group):-1),i.key=(t=>{let i=5381;for(let s=0;s<t.length;s++)i=(i<<5)+i+t.charCodeAt(s)|0;return(i>>>0).toString(36)})(i.history.join("|")),i})(t);this.ti(),this.zi?.close(),this.Kt=i,this.hi=t,this.M=[],this.Ai=new Ct(i),this.F=Yt("powerweave-open-"+i.key)??{},this.Pt="powerweave-money-"+i.key,this.Ci=i.price_entity?Yt(this.Pt)??{day:"",saved:0,t:0}:void 0,this.Ot=!1,this.zt=i.consumers.map(()=>new Float32Array(60).fill(NaN)),this.At=i.consumers.map(()=>0),this.Ct=this.Nt=0,this.Tt=!1,this.Ni=void 0,this.ii=void 0,this.Ei=void 0,this.Ti=void 0,this.L="",this._L=void 0,this.it=0,this.Pi(this.Di()),this.q=!0,this.requestUpdate(),this.Jt&&(this.Oi(this.Jt),this.ji())}set hass(t){this.Jt=t,this.ni?.update(t),this.Kt&&this.Oi(t)&&(this.q=!0,this.Xt())}get hass(){return this.Jt}set layout(t){t!==this.Ui&&(this.Ui=t,this._L=void 0,this.ji())}get layout(){return this.Ui}getCardSize(){const t=this.Kt?.layout;return"tile"===t?2:"mini"===t?3:this._L?Math.ceil((this._L.h+70)/50):7}getGridOptions(){switch(this.Kt?.layout){case"wide":return{columns:"full",min_columns:12,min_rows:6};case"mini":return{columns:12,rows:3,min_columns:6,min_rows:2};case"tile":return{columns:4,rows:2,min_columns:3,min_rows:1};default:return{columns:12,rows:6,min_columns:6,min_rows:3}}}Oi(t){const i=this.Kt.entities,s=this.M,e=t.states;let o=!1;for(let h=0;h<i.length;h++){const t=e[i[h]];t!==s[h]&&(s[h]=t,o=!0)}const r=t.locale?.language??t.language,n=(t=>{const i=t?.locale?.number_format;if("comma_decimal"===i)return".";if("decimal_comma"===i||"space_comma"===i)return",";try{return new Intl.NumberFormat(t?.locale?.language).format(1.5).charAt(1)}catch{return"."}})(t);return r===this.Ii&&n===this.S||(this.Ii=r,this.S=n,this.Wi=void 0,this.Ri=void 0,this.L="",o=!0),o}Di(){const t=this.Kt?.performance_mode;if("auto"!==t)return"lite"===t;const i=navigator;return!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||i.hardwareConcurrency<=4||i.deviceMemory<=2||!!i.connection?.saveData}Pi(t){this.I=t,this.st?.toggleAttribute("lite",t)}connectedCallback(){if(super.connectedCallback(),this.Li=new ResizeObserver(t=>{const{width:i,height:s}=t[0].contentRect;requestAnimationFrame(()=>this.Fi(Math.round(i),Math.round(s)))}),this.Li.observe(this),"undefined"!=typeof IntersectionObserver&&(this.Gi=new IntersectionObserver(t=>{this.tt=t[t.length-1].isIntersecting,this.Gt()}),this.Gi.observe(this)),"auto"===this.Kt?.performance_mode&&!this.I)try{const t=performance.now();this.Xi=new PerformanceObserver(i=>{performance.now()-t<6e4&&(this.it+=i.getEntries().length),this.it>3&&this.Pi(!0),(this.I||performance.now()-t>=6e4)&&this.Xi?.disconnect()}),this.Xi.observe({entryTypes:["longtask"]})}catch{}document.addEventListener("visibilitychange",this.Gt),this.Gt()}disconnectedCallback(){super.disconnectedCallback(),this.Li?.disconnect(),this.Gi?.disconnect(),this.Xi?.disconnect(),this.Li=this.Gi=this.Xi=void 0,document.removeEventListener("visibilitychange",this.Gt),clearTimeout(this.xt),this.ti(),this.zi?.close(),this.ni?.close(),this.Gt(),this.Ci&&Ht(this.Pt,this.Ci)}Fi(t,i){if(t<=0||t===this.A&&i===this.N)return;const s=t!==this.A||"grid"===this.Ui;this.A=t,this.N=i,s&&(this._L=void 0),this.ji()}Xt(){if(!this.K||this.B||this.It>=0)return;const t=this.Kt.update_interval-(Date.now()-this.Z);t<=0?this.ji():this.B=window.setTimeout(()=>{this.B=0,this.ji()},t)}Yi(t){const i=this.Kt;return("wide"===this.Ti||"compact"===this.Ti)&&i[t]&&(!i.auto[t]||"wide"===this.Ti)}ji(){const t=this.Kt;if(!t||!this.Jt||this.A<=0)return;const i=Date.now(),s=this.It<0,e="grid"===this.Ui?this.N:0;this.q=!1,this.Z=i;const o=((t,i,s,e)=>{if("auto"!==t)return t;const o=(t,i,s)=>t<(void 0===e?i:i+(s?16:-16));return s>0&&o(s,150,"tile"===e)?"tile":o(i,360,"mini"===e)||s>0&&o(s,215,"mini"===e||"tile"===e)?"mini":o(i,640,"wide"!==e)?"compact":"wide"})(t.layout,this.A,e,this.Ti);o!==this.Ti&&(this.Ti=o,this.L="","wide"!==o&&"compact"!==o&&this.ti());const r=this.Hi=$t(t,s?this.Bt:this.Vt);if(s&&this.qi(r,i),"mini"===o||"tile"===o){let t=o;return"mini"===o&&(this.R=this.Ai.build(r,{},i,3).filter(t=>t.kind<"h"),t+=At(this.R)),void(t!==this.L?(this.L=t,this._L=void 0,this.requestUpdate()):this.Bi(r))}const n="compact"===o,h=n&&("vertical"===t.orientation||"auto"===t.orientation&&!e&&this.A<t.compact_width),a=n&&e&&!h?e-22-(this.Ji()?46:0):0;if(s){const t=n?Math.min(5,Math.max(1,a?Math.floor(a/36)-2:5)):0,s=this.Ai.build(r,this.F,i,t),e=o+(h?"v":"")+At(s);e!==this.L&&(this.L=e,this.R=s,this._L=void 0)}if(!this._L)return this.D=h,this.U="wide"===o&&"panel"===this.Ui&&this.A>=900,this.P=this.A-24-(this.U?220:0),this._L=((t,i,s,e={})=>e.vertical?((t,i,s)=>{const e=Math.min(i,3)||1,o=Math.ceil(i/e),r=(t-6*(e-1))/e,n=Math.round(t/2),h=8+54*o+20+40,a=[];for(let d=0;d<i;d++){const t=d%e*(r+6),s=8+54*Math.floor(d/e),o=yt(d,i,20);a.push({x:mt(t),y:s,w:mt(r),h:48,d:vt(t+r/2,s+48,n+o,h-Math.sqrt(1600-o*o)),a:[t+r/2,s+48,n+o,h-Math.sqrt(1600-o*o)],v:!0})}const c=[];let l=h+40+12;for(const d of s){const i=d.head?26:48,s=d.child?12:0,e=l+i-6;c.push({x:s,y:l,w:t-s,h:i-4,d:d.head?"":`M${s+4} ${e}L${t-4} ${e}`,a:d.head?void 0:[s+4,e,t-4,e]}),l+=i}return{w:t,h:l+8,compact:!0,hx:n,hy:h,r:40,src:a,rows:c,gx1:4,gx2:t-4}})(t,i,s):((t,i,s,e,o)=>{const r=e?36:44,n=e?ft(.27*t,90,130):ft(.26*t,96,170),h=e?ft(.34*t,120,180):ft(.38*t,140,260),a=Math.round(n+(t-n-h)/2);let c=0,l=0;for(const x of s)c+=x.head?26/46:1,x.head||l++;let d=s.length<=8?46:s.length<=16?38:32,p=e?52:58;o>0&&(d=ft(Math.floor((o-16)/Math.max(1,c)),30,46),p=ft(Math.floor((o-16)/Math.max(1,i)),40,p));const u=s.reduce((t,i)=>t+(i.head?26:d),0),f=Math.max(r+6,i*p/2,Math.min(u/2,170)),m=8+f,g=Math.max(m+f,8+u)+8,v=[];for(let x=0;x<i;x++){const t=m+(x-(i-1)/2)*p,s=yt(x,i,.5*r);v.push({x:0,y:mt(t-(p-8)/2),w:mt(n),h:p-8,d:gt(n,t,a-Math.sqrt(r*r-s*s),m+s),a:[n,t,a-Math.sqrt(r*r-s*s),m+s]})}const y=[];let b=u/2<=f?m-u/2:8,w=0;for(const x of s){const i=x.head?26:d,s=x.child?12:0;let e,o="";if(!x.head){const n=yt(w++,l,.6*r);e=[a+Math.sqrt(r*r-n*n),m+n,t-h+s,b+i/2],o=gt(e[0],e[1],e[2],e[3])}y.push({x:mt(t-h+s),y:mt(b+2),w:mt(h-s),h:i-4,d:o,a:e}),b+=i}return{w:t,h:mt(g),compact:!1,hx:a,hy:mt(m),r,src:v,rows:y,gx1:mt(a+.8*r),gx2:mt(t-h)}})(t,i,s,!!e.small,e.avail??0))(this.P,t.sources.length,this.R,{vertical:h,small:n,avail:a}),void this.requestUpdate();this.Vi(r,s&&t.smoothing>0&&this.K&&!this.I)}qi(t,i){const s=this.Kt;if(s.sparklines){const s=Math.floor(i/6e4);if(this.Nt&&s!==this.Nt){const t=Math.min(60,s-this.Nt);this.zt.forEach((i,s)=>{i.copyWithin(0,t),i.fill(NaN,60-t),this.Ct&&(i[60-t]=this.At[s]/this.Ct),this.At[s]=0}),this.Ct=0,this.Et=!0}this.Nt=s;for(let i=0;i<t.cons.length;i++)this.At[i]+=Gt(t.cons[i]);this.Ct++}const e=this.Ci;if(e){const o=kt(this.Jt.states[s.price_entity]);((t,i,s,e)=>{const o=_t(i),r=i-t.t,n=t.day!==o;return n?(t.day=o,t.saved=0):r>0&&r<=6e5&&e>0&&s>0&&(t.saved+=s/1e3*e*(r/36e5)),t.t=i,!n&&r<=6e5})(e,i,t.home*t.self,o)||this.Ot||!this.Jt.callWS||(this.Ot=!0,this.si().then(t=>{_t(t.start)===_t(Date.now())&&(e.saved=this.Zi(t).saved,this.vt="")},Xt)),i-this.Dt>6e4&&(this.Dt=i,Ht(this.Pt,e))}}Zi(t){const i=this.Kt,s=this.Jt.states,e=this.jt.get(i.price_entity??""),o=this.jt.get(i.export_price_entity??""),r=kt(s[i.price_entity??""])||0,n=kt(s[i.export_price_entity??""])||0,h=this.It,a={solar:0,imp:0,exp:0,home:0,self:0,cost:0,saved:0},c=Lt/36e5/1e3;for(let l=0;l<t.n;l++){this.It=l;const t=$t(i,this.Vt),s=e&&e[l]==e[l]?e[l]:r,h=o&&o[l]==o[l]?o[l]:n,d=t.home*t.self;i.sources.forEach((i,s)=>{"solar"===i.type&&(a.solar+=Gt(t.src[s])*c)}),a.imp+=t.imp*c,a.exp+=t.exp*c,a.home+=t.home*c,a.self+=d*c,a.cost+=(t.imp*s-t.exp*h)*c,a.saved+=d*s*c}return this.It=h,a}si(){const t=this.Kt,i=this.Jt;if(!this.ii){const s=t.history.slice();for(const i of[t.price_entity,t.export_price_entity])i&&s.push(i);this.Ut=Date.now(),this.ii=import("./powerweave-data-BBMFYzjo.js").then(e=>e.loadDay(i,s,t.key,Date.now())).then(t=>(this.Ni=t,this.jt=new Map(t.ids.map((i,s)=>[i,t.data[s]])),t)),this.ii.catch(()=>this.ii=void 0)}return this.ii}Yt(){!this.Tt&&this.K&&"wide"===this.Ti&&this.Yi("sparklines")&&this.Jt?.callWS&&(this.Tt=!0,this.si().then(t=>this.Ki(t),Xt))}Ki(t){const i=this.Kt,s=Math.floor(Date.now()/6e4)-60;i.consumers.forEach((i,e)=>{const o=i.entity?this.jt.get(i.entity):void 0;if(!o)return;const r=this.zt[e];for(let n=0;n<60;n++){const e=Math.floor((6e4*(s+n)-t.start)/Lt);r[n]!=r[n]&&e>=0&&e<t.n&&(r[n]=Math.max(0,o[e]*(i.invert?-1:1)))}}),this.Et=!0,this.Hi&&this._L&&this.It<0&&this.Vi(this.Hi,!1)}Qi(){!this.Ft.length||!this.Jt?.callWS||Date.now()-this.Lt<Lt||(this.Lt=Date.now(),Date.now()-this.Ut>Lt&&(this.ii=void 0),this.si().then(t=>{this.Ei=this.Zi(t),this.ts()},Xt))}ts(){const t=this.Ei;if(!t||this.Ft.length<5)return;const i=t=>this.ss(t,1)+" kWh",s=t.home>0?Math.round(t.self/t.home*100)+" % · ":"";[i(t.solar),i(t.imp),i(t.exp),s+i(t.self),this.rs(t.cost)].forEach((t,i)=>this.Ft[i].textContent=t)}ss(t,i){const s=t.toFixed(i);return"."===this.S?s:s.replace(".",this.S)}ns(t){return((t,i,s=".")=>{const e=Math.abs(t),o=e>=i.kilo_threshold?(e/1e3).toFixed(i.kilo_decimals)+" kW":e.toFixed(i.watt_decimals)+" W";return"."===s?o:o.replace(".",s)})(t,this.Kt,this.S)}oi(t,i){return((t,i,s)=>{const e=((t,i)=>t[i??""]??t[(i??"").split("-")[0]]??t.en)(wt,t)[i]??bt[i]??i;return void 0===s?e:e.replace("{0}",String(s))})(this.Ii,t,i)}hs(t){const i=t.imp-t.exp;return Math.abs(i)>=10?this.oi(i>0?"importing":"exporting",this.ns(i)):""}Vi(t,i){const s=this.Kt,e=this.R,o=this.Jt.states,r=this.It<0,n="wide"===this.Ti&&s.origin_tracking&&t.supply>0,h=r&&s.moments&&!this.I,a=r?this.Bt:this.Vt;this.X=Math.max(t.home,t.supply,1);for(const c of this.G){let i,l="",d=!1;if(0===c.kind){const e=s.sources[c.i];i=t.src[c.i],e.soc_entity?l=Ot(o[e.soc_entity],this.S):e.forecast_entity&&(l=this.oi("forecast",this.ns(a(e.forecast_entity)||0))),"grid"===e.type&&(d="on"===o[e.outage_entity??""]?.state||r&&i!=i)}else if(1===c.kind)i=t.home,t.supply>0&&(l=Math.round(100*t.self)+" %");else{const r=e[c.i],a=r.ci>=0?s.consumers[r.ci]:void 0;if(i=zt(r,t),n&&i>=1){let e=t.solarRest;if(a)a.solar_first&&(e=t.solarFirst);else if(r.members&&t.solarFirst!==e){e=0;for(const i of r.members)e+=Gt(t.cons[i])*(s.consumers[i].solar_first?t.solarFirst:t.solarRest);e/=i}l=this.oi("pct_solar",Math.round(100*e))}if(a){const t=Ot(o[a.secondary_entity??""],this.S);if(t&&(l+=(l?" · ":"")+t),c.c){const t=o[a.control_entity];t!==c.cref&&(c.cref=t,c.c.toggleAttribute("on","on"===t?.state))}const e=a.threshold??s.pulse_threshold;h&&!c.fresh&&c.to<e&&i>=e&&(c.el.removeAttribute("pulse"),c.el.offsetWidth,c.el.setAttribute("pulse",""))}}c.s&&l!==c.sub&&(c.sub=l,c.sa?c.s.setAttribute("data-s",l):c.s.textContent=l),c.fresh=!1,c.na=i!=i,c.to=c.na?0:i,c.from=c.cur,d!==c.el.hasAttribute("out")&&(c.el.toggleAttribute("out",d),c.f?.toggleAttribute("out",d),c.bits=-1)}this.cs(t),cancelAnimationFrame(this.J),this.J=0,i?(this.V=performance.now(),this.J=requestAnimationFrame(this.Zt)):this.qt(1),this.zi?.update()}qt(t){const i=this.Kt,s=t>=1,e="compact"===this.Ti,o=i.flow_min_width,r=Math.min(i.flow_max_width,this.D?6:e?10:99),n=r/this.X;for(const h of this.G){const e=h.cur=s?h.to:h.from+(h.to-h.from)*t,a=Math.abs(e),c=h.na?this.oi("unavailable"):this.ns(a);c!==h.txt&&(h.v.textContent=h.txt=c);const l=h.f;if(l){const t=a<1?0:Math.round(2*Math.min(r,Math.max(o,a*n)))/2;t!==h.w&&(h.w=t,l.style.setProperty("--w",t+"px"))}if(!s)continue;const d=a<1||h.el.hasAttribute("out"),p=(h.na?1:0)|(d?2:0)|(e<-1?4:0);if(p!==h.bits){h.bits=p,h.el.toggleAttribute("na",h.na),l&&(l.toggleAttribute("off",a<1),l.toggleAttribute("rev",e<-1));for(const t of h.p)t.toggleAttribute("off",d),t.toggleAttribute("rev",e<-1)}if(h.p.length&&!d){const t=Math.round(12*Math.min(1,a/i.particle_reference_power));if(t!==h.lv){h.lv=t;const s=1/i.particle_duration_max,e=(1/(s+(1/i.particle_duration_min-s)*t/12)).toFixed(2)+"s";for(const t of h.p)t.style.setProperty("--d",e)}}c!==h.aria&&h.el.setAttribute("aria-label",h.name+": "+(h.aria=c))}}cs(t){const i=this.Kt,s=this.Jt.states,e=t.mix;let o=`${Math.round(100*t.solarRest)},${Math.round(100*t.solarFirst)};`;for(let c=0;c<e.rest.length;c++)o+=`${Math.round(200*e.rest[c])},${Math.round(200*e.first[c])},${Math.round(200*e.home[c])};`;if(o!==this.nt){this.nt=o;const i=this.et;i?.style.setProperty("--sr",t.solarRest.toFixed(2)),i?.style.setProperty("--sf",t.solarFirst.toFixed(2)),[e.rest,e.first].forEach((t,i)=>{const s=this.ot[i];let e=0;s&&t.forEach((t,i)=>{s[2*i].setAttribute("offset",e.toFixed(3)),e+=t,s[2*i+1].setAttribute("offset",e.toFixed(3))})});let s=0;this.rt.forEach((t,i)=>{t.style.strokeDasharray=(100*e.home[i]).toFixed(1)+" 100",t.style.strokeDashoffset=(100*-s).toFixed(1),s+=e.home[i]})}if(this.ht){let i=t.supply>0?this.oi("self",Math.round(100*t.self)):"";const s=this.hs(t);s&&(i+=(i?" · ":"")+s),i!==this.lt&&(this.ht.textContent=this.lt=i)}if(this.ct){const s=this.G.some(t=>t.el.hasAttribute("out"));let e="";s?e=this.oi("outage"):i.moments?t.supply>0&&t.self>=.995&&t.imp<10&&(e=t.exp>=10?this.oi("grid_export"):this.oi("all_solar")):e="",e!==this.dt&&(this.ct.textContent=this.dt=e,this.ct.toggleAttribute("warn",s))}for(let c=0;c<this.ut.length;c++){const t=this.ut[c],e=s[i.chips[c].entity];e!==t.ref&&(t.ref=e,t.el.textContent=Ot(e,this.S))}if(this.Ci&&this.ft){const e=(r=t.imp,n=t.exp,((r||0)*(kt(s[i.price_entity])||0)-(n||0)*(kt(s[i.export_price_entity])||0))/1e3),o=this.oi("per_hour",this.rs(e)),h=this.rs(this.Ci.saved);o+h!==this.vt&&(this.vt=o+h,this.ft.textContent=o,this.gt&&(this.gt.textContent=h))}var r,n;const h=Date.now(),a=this.It>=0;if((a||h-this.bt>=6e4)&&(this.bt=a?0:h,this.ls(a?this.Ni.start+(this.It+.5)*Lt:h,!a)),this.Et&&!a){this.Et=!1;for(const t of this.G){if(!t.sp)continue;const i=this.R[t.i],s=i.ci>=0?this.zt[i.ci]:null,e=t=>{if(s)return s[t];let e=0;for(const s of i.members)e+=Gt(this.zt[s][t]);return e};t.el.style.setProperty("--sp",Tt(e))}}}rs(t){try{return this.Wi??(this.Wi=new Intl.NumberFormat(this.Ii,{style:"currency",currency:this.Jt.config?.currency||"EUR"})),this.Wi.format(t||0)}catch{return(t||0).toFixed(2)}}ds(){const t=this.Jt.locale?.time_format;return this.Ri??(this.Ri=new Intl.DateTimeFormat(this.Ii,{hour:"2-digit",minute:"2-digit",hour12:"12"===t||"24"!==t&&void 0}))}ls(t,i){const s=this.Kt,e=this.Jt.states[s.sun_entity]?.attributes,o=Date.parse(e?.next_rising),r=Date.parse(e?.next_setting),n=o==o&&r==r?((t,i,s)=>{const e=new Date(t);e.setHours(0,0,0,0);const o=e.getTime(),r=Et(i,o),n=Et(s,o);if(r<n&&t>=r&&t<=n)return{t:(t-r)/(n-r),night:!1,rise:r,set:n};const h=t<r?n-Nt:n,a=t<r?r:r+Nt,c=a>h?(t-h)/(a-h):0;return{t:Math.min(1,Math.max(0,c)),night:!0,rise:r,set:n}})(t,o,r):void 0,h=this.yt;if(h&&(h.toggleAttribute("off",!n),n)){const t=20+n.t*(this.P-40),i=42-136*n.t*(1-n.t);h.toggleAttribute("night",n.night),h.querySelector("g").setAttribute("transform",`translate(${t.toFixed(1)} ${i.toFixed(1)})`);const s=h.querySelectorAll("text");s[0].textContent="↑ "+this.ds().format(n.rise),s[1].textContent=this.ds().format(n.set)+" ↓"}if(!i)return;const a=this.st;if(a&&"ambient"===s.display_mode&&(a.toggleAttribute("dim",!!n?.night),t-this.St>=12e4)){this.St=t;const[i,s]=Ft[this.Mt=(this.Mt+1)%Ft.length];a.style.transform=`translate(${i}px,${s}px)`}this.Qi();const c=n?!n.night:void 0;this.ps&&!1===c&&this.us(),this.ps=c}us(){const t=this.Kt,i="powerweave-confetti-"+t.key,s=_t(Date.now()),e=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;t.moments&&t.confetti&&!this.I&&!e&&this.K&&this.Jt?.callWS&&Yt(i)!==s&&(this.ii=void 0,this.si().then(t=>{const e=this.Zi(t);if(!(e.home<=0||e.imp>.005*e.home)&&this.st)return Ht(i,s),import("./powerweave-confetti-DJhyv25J.js").then(t=>t.confetti(this.st))},Xt))}ei(t){const i=this.Kt;return{day:t,colors:i.sources.map((t,i)=>this.fs(i)),t:t=>this.oi(t),time:t=>this.ds().format(t),slot:t=>{const s=this.It;this.It=t;const e=$t(i,this.Vt);let o=-1,r=0,n=0;return i.sources.forEach((t,i)=>{const s=e.src[i];s>1&&(o<0||s>e.src[o])&&(o=i),"solar"===t.type&&(r+=Gt(s),n+=Gt(this.Vt(t.forecast_entity)))}),this.It=s,[o,r,n]},scrub:t=>{this.It=t,this.bt=0,this.ji()}}}ti(){this.Wt=!1,this.Ht?.destroy(),this.Ht=void 0;const t=this.renderRoot;t?.querySelector(".tb.th0")?.removeAttribute("on");const i=t?.querySelector(".tm");i&&(i.textContent=""),this.It>=0&&(this.It=-1,this.bt=0,this.ji())}async gs(t,i){const s=this.Kt,e=s.consumers[i],o=this.st;if(this.zi||!o)return;const r=t.el.getBoundingClientRect();try{const n=await(import("./powerweave-focus-CCcgwU0G.js")),h=this.Jt?.callWS?await this.si().catch(()=>{}):void 0,a=h&&e.entity?this.jt.get(e.entity):void 0;let c=0,l=0;const d=/* @__PURE__ */new Float32Array(288);if(h&&a){const t=this.It;for(let o=0;o<h.n;o++){this.It=o;const t=$t(s,this.Vt),r=Gt(t.cons[i]);d[o]=r,c+=r,l+=r*(e.solar_first?t.solarFirst:t.solarRest)}this.It=t}const p=e.control_entity,u={title:t.name,icon:t.el.querySelector("ha-icon")?.getAttribute("icon")??"mdi:flash",color:t.el.style.getPropertyValue("--c"),from:r,lite:this.I,power:()=>this.vs(t.id)?.txt??this.ns(Gt(this.Hi?.cons[i]??0)),energy:a?this.ss(c*Lt/36e5/1e3,1)+" kWh":"",solar:a&&c>0?this.oi("pct_solar",Math.round(l/c*100)):"",series:d,control:p?{on:()=>"on"===this.Jt?.states[p]?.state,toggle:()=>this.li(i)}:void 0,moreInfo:()=>lt(this,{entity:e.entity},!1),t:t=>this.oi(t),closed:()=>this.zi=void 0};!this.zi&&this.isConnected&&(this.zi=n.openFocus(o,u))}catch(n){console.warn("PowerWeave: the focus view could not be opened",n)}}li(t){const i=this.Kt.consumers[t],s=i.control_entity;if(!s||!this.Jt?.callService)return;const e=this.ys(i,s);if(i.control_confirm&&!window.confirm(this.oi("confirm",e)))return;const o=s.split(".")[0];this.Jt.callService(o,/button$/.test(o)?"press":"toggle",{entity_id:s})}pi(t){return t.target.closest("[data-n]")?.dataset.n}vs(t){return t?this.G.find(i=>i.id===t):void 0}di(t,i){const s=this.vs(t),e=this.Kt;if(s&&t)if(1===s.kind)lt(s.el,e.home,i);else if(0===s.kind)lt(s.el,this.bs(s.i),i);else{const o=this.R[s.i];if(o.ci>=0){const t=e.consumers[o.ci],r=(i?t.hold_action:t.tap_action)?.action;"focus"===r||!r&&!i&&e.focus?this.gs(s,o.ci):lt(s.el,t,i)}else o.members&&!i&&("compact"===this.Ti?this.ri():(this.F[t]=!o.head,Ht("powerweave-open-"+e.key,this.F),this.ji()))}}bs(t){const i=this.Kt.sources[t];return{...i,entity:i.entity??i.import_entity??i.discharge_entity}}xi(t){this.Rt=t,this.st?.toggleAttribute("today",t),this.renderRoot.querySelectorAll(".tv").forEach((i,s)=>{i.toggleAttribute("on",1===s===t),i.setAttribute("aria-pressed",String(1===s===t))}),t&&this.Qi()}ki(t){if(t===this.wt)return;const i=(t,i)=>{const s=this.vs(t);if(s){s.el.toggleAttribute("on",i),s.f?.toggleAttribute("on",i);for(const t of s.p)t.toggleAttribute("on",i)}};i(this.wt,!1),this.wt=t,i(t,!0),this.et?.toggleAttribute("hl",!!t&&"h"!==t)}fs(t){const i=this.Kt.sources,s=i[t];if(s.color)return s.color;let e=0;for(let o=0;o<t;o++)i[o].type===s.type&&e++;return"solar"===s.type&&e?Ut[(e-1)%Ut.length]:jt[s.type]}ys(t,i){return t.name??this.Jt?.states[t.entity??""]?.attributes.friendly_name??t.entity??i}Ji(){const t=this.Kt;return!!(t.title||t.show_status||t.chips.length||t.price_entity||t.time_machine)}ws(t){return this.Kt.sources.findIndex(i=>i.type===t)}fi(t){const i=this.Kt;if("home"===t)return{...i.home,name:i.home.name??this.oi("home"),icon:i.home.icon??"mdi:home",color:i.home.color??"var(--primary-color)"};const s="self_consumption"===t?"solar":t,e=this.ws(s),o=e>=0?this.bs(e):{};return{entity:o.entity,tap_action:o.tap_action,name:this.oi("self_consumption"===t?"self_short":s),icon:"self_consumption"===t?"mdi:leaf":It[s],color:e>=0?this.fs(e):jt[s]}}xs(t,i){const s=this.Kt,e=t=>s.sources.reduce((s,e,o)=>s+(e.type===t&&i.src[o]||0),0),o=(r=this.hs(i)).charAt(0).toUpperCase()+r.slice(1);var r;const n=i.supply>0?this.oi("self",Math.round(100*i.self)):"";switch(t){case"solar":return[this.ns(e("solar")),o||n];case"grid":{const t=i.imp-i.exp,s=Math.abs(t)<10?"grid_idle":t>0?"grid_import":"grid_export";return[this.ns(t),this.oi(s)]}case"self_consumption":return[i.supply>0?Math.round(100*i.self)+" %":"–",o];case"battery":{const t=e("battery"),i=s.sources[this.ws("battery")]?.soc_entity,o=Math.abs(t)<10?"":this.oi(t>0?"discharging":"charging"),r=Ot(this.Jt.states[i??""],this.S);return[this.ns(t),o&&r?o+" · "+r:o||r]}default:return[this.ns(i.home),n||o]}}$s(){const t=[];return this.ws("solar")>=0&&t.push("solar"),this.ws("grid")>=0&&t.push("grid"),this.ws("battery")>=0&&t.length<2&&t.push("battery"),t.push("home"),t}Bi(t){const i=[];if("tile"===this.Ti)i.push(...this.xs(this.Kt.metric,t));else{for(const e of this.$s())i.push(...this.xs(e,t));const s=Math.max(t.home,1);for(const e of this.R){const o=Gt(zt(e,t));i.push(this.ns(o),`scaleX(${Math.min(1,o/s).toFixed(3)})`)}}this.Y.forEach((t,s)=>{i[s]!==this.H[s]&&(this.H[s]=i[s],"I"===t.tagName?t.style.transform=i[s]:t.textContent=i[s])}),this.Hi&&"ambient"===this.Kt.display_mode&&Date.now()-this.bt>=6e4&&(this.bt=Date.now(),this.ls(this.bt,!0))}_s(t){const i=this.Kt,s=this.Jt?.states??{};if(t.ci>=0){const e=i.consumers[t.ci];return{name:this.ys(e,""),icon:e.icon??s[e.entity??""]?.attributes.icon??"mdi:flash",color:e.color??Wt[t.ci%Wt.length]}}if("g"===t.kind){const s=i.groups[t.gi];return{name:s.name??s.id,icon:s.icon??"mdi:folder-outline",color:s.color??Wt[(t.gi+5)%Wt.length]}}return"o"===t.kind?{name:this.oi("others",t.members.length),icon:"mdi:dots-horizontal-circle-outline",color:Rt}:{name:this.oi("untracked"),icon:"mdi:help-circle-outline",color:Rt}}render(){const t=this.Kt;if(!t)return q;const i=this.Ti,s="ambient"===t.display_mode;let e=q;return"tile"===i?e=this.ks(t):"mini"===i?e=this.Ms():i&&this._L&&(e=this.Ss(t,this._L)),X`<ha-card
      data-st=${t.style}
      ?amb=${s}
      ?lite=${this.I}
      ?fit=${"grid"===this.Ui&&"wide"===i}
      @pointerdown=${this.bi}
      @pointerup=${this.wi}
      >${e}</ha-card
    >`}ks(t){const i=this.fi(t.metric);return X`<div
      class="tile"
      data-m=${t.metric}
      role="button"
      tabindex="0"
      style="--c:${i.color}"
      @click=${this.ui}
      @keydown=${this.ui}
    >
      <ha-icon icon=${i.icon}></ha-icon><span class="ml">${i.name}</span
      ><b class="mv" data-x></b><span class="tc" data-x></span>
    </div>`}Ms(){return X`<div class="mm" @click=${this.ui} @keydown=${this.ui}>
        ${this.$s().map(t=>{const i=this.fi(t);return X`<div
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
      ${this.R.map(t=>{const i=this._s(t);return X`<div class="mb" style="--c:${i.color}">
          <span>${i.name}</span><b data-x></b><i data-x></i>
        </div>`})}`}Ss(t,i){const s="compact"===this.Ti,e=this.Yi("sky"),o=this.Yi("time_machine"),r=this.U||this.D,n=(t,i,e)=>X`<span class="chip" title=${i}
        ><ha-icon icon=${t}></ha-icon>${i&&!s?i:q}<b class=${e}></b
      ></span>`,h=(t,i)=>X`<button
        class="tb tv"
        ?on=${i}
        aria-pressed=${i}
        @click=${()=>this.xi("today"===t)}
      >
        ${this.oi(t)}
      </button>`;return X`${this.Ji()?X`<div class="hd">
              <div class="tt">
                ${t.title?X`<span class="ti">${t.title}<span class="bd"></span></span>`:q}
                ${t.show_status?X`<span class="st"></span>`:q}
              </div>
              <div class="ch">
                ${s?q:t.chips.map(t=>n(t.icon??"mdi:lightning-bolt",t.name??"","cv"))}
                ${t.price_entity?n("mdi:cash-clock",this.oi("cost"),"cc"):q}
                ${t.price_entity&&!s?n("mdi:piggy-bank-outline",this.oi("saved"),"cs"):q}
                ${this.D?[h("now",!this.Rt),h("today",this.Rt)]:q}
                ${o?X`<button
                        class="tb th0"
                        title=${this.oi("history")}
                        aria-label=${this.oi("history")}
                        @click=${this.Qt}
                      >
                        <ha-icon icon="mdi:history"></ha-icon>
                      </button>`:q}
                ${s?X`<button
                        class="tb"
                        title=${this.oi("expand")}
                        aria-label=${this.oi("expand")}
                        @click=${this.ri}
                      >
                        <ha-icon icon="mdi:arrow-expand"></ha-icon>
                      </button>`:q}
              </div>
            </div>`:q}
      ${e?X`<svg
              class="sky"
              off
              viewBox="0 0 ${i.w} 58"
              role="img"
              aria-label=${this.oi("sunrise")+" / "+this.oi("sunset")}
            >
              <path class="arc" d="M20 42Q${i.w/2} -26 ${i.w-20} 42" />
              <g>
                <circle class="su" r="12" opacity=".25" />
                <circle class="su" r="6.5" />
                <path class="mo" d="M2-8a8 8 0 1 0 6 12A7 7 0 0 1 2-8z" />
              </g>
              <text x="6" y="54"></text>
              <text x=${i.w-6} y="54" text-anchor="end"></text>
            </svg>`:q}
      <div class="body ${this.U?"side":""}">
        ${this.zs(t,i)}
        ${r?X`<div class="td">
                <p class="th">${this.oi("today")}</p>
                ${["solar","imported","exported","self_short","cost_today"].map(t=>X`<div class="dr">${this.oi(t)}<b class="dv">–</b></div>`)}
              </div>`:q}
      </div>
      <div class="tm"></div>`}zs(t,i){const s=this.R,e="compact"===this.Ti,o=s.reduce((t,i)=>t+(i.head?0:1),0),r=this.ws("solar"),n=t.origin_tracking&&r>=0,h=n&&!e&&o<=16,a=t.particles&&!this.I&&!(e&&"full"!==t.performance_mode),c=!e&&s.length>16,l=c?1:2,d=this.ws("grid"),p=d>=0?this.fs(d):Rt,u=(t,i)=>`left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;--c:${i}`,f=(t,i,s,e,o)=>i.d?c&&"c"===e?Y`<path class="f b ${o}" data-f=${t} d=${i.d} style="--c:${s}${o?`;stroke:url(#${o.includes("sf")?"gf":"gr"})`:""}"></path>`:Y`<g class="f ${o}" data-f=${t} data-t=${e} style="--c:${s}"><path class="b" d=${i.d} style=${o&&!h?`stroke:url(#${o.includes("sf")?"gf":"gr"})`:q}></path>${o&&h?Y`<path class="bs" d=${i.d}></path>`:q}</g>`:q,m=(t,i,s,e)=>a&&i.a?Array.from({length:l},(o,r)=>X`<i
                class="pt ${e} ${i.v?"vy":""} ${r?"d2":""}"
                data-p=${t}
                style="left:${i.a[0].toFixed(1)}px;top:${i.a[1].toFixed(1)}px;--dx:${(i.a[2]-i.a[0]).toFixed(1)}px;--dy:${(i.a[3]-i.a[1]).toFixed(1)}px;--c:${s}"
              ></i>`):q,g=s=>Y`<linearGradient id=${s} gradientUnits="userSpaceOnUse" x1=${i.gx1} x2=${i.gx2} y1="0" y2="0">${t.sources.map((t,i)=>Y`<stop style="stop-color:${this.fs(i)}"></stop><stop style="stop-color:${this.fs(i)}"></stop>`)}</linearGradient>`,v=s.map((i,s)=>{const e=i.ci>=0&&t.consumers[i.ci].solar_first;return{row:i,i:s,...this._s(i),cls:n?e?"og sf":"og":""}}),y=this.Yi("sparklines")&&!this.D;return X`<div
      class="stage ${e?"cm":""} ${this.D?"cp":""} ${h?"sx":""} ${c?"dense":""} ${y?"spk":""} ${a?"":"nop"}"
      style="width:${i.w}px;height:${i.h}px;--so:${r>=0?this.fs(r):Rt};--gc:${p}"
      @click=${this.ai}
      @keydown=${this.$i}
      @pointerdown=${this.mi}
      @pointerup=${this.yi}
      @pointercancel=${this.yi}
      @pointerover=${this._i}
      @pointerleave=${this.Si}
      @focusin=${this.Mi}
      @focusout=${this.Si}
    >
      <svg class="fl" width=${i.w} height=${i.h} aria-hidden="true">
        ${n&&!h?Y`<defs>${g("gr")}${g("gf")}</defs>`:q}
        ${t.sources.map((t,s)=>f("s"+s,i.src[s],this.fs(s),t.type,""))}
        ${v.map(t=>f(t.row.id,i.rows[t.i],t.color,"c",t.cls))}
        <circle class="rb" cx=${i.hx} cy=${i.hy} r=${i.r-3}></circle>
        <g transform="rotate(-90 ${i.hx} ${i.hy})">
          ${t.sources.map((t,s)=>Y`<circle class="rg" cx=${i.hx} cy=${i.hy} r=${i.r-3} pathLength="100" style="stroke:${this.fs(s)}"></circle>`)}
        </g>
      </svg>
      ${t.sources.map((t,s)=>m("s"+s,i.src[s],this.fs(s),""))}
      ${c?q:v.map(t=>m(t.row.id,i.rows[t.i],t.color,t.cls&&"og"))}
      ${t.sources.map((t,s)=>{const e=this.ys(t.name?t:{},this.oi(t.type));return X`<div
          class="n ns"
          data-n=${"s"+s}
          data-l=${e}
          role="button"
          tabindex="0"
          style=${u(i.src[s],this.fs(s))}
        >
          <ha-icon icon=${t.icon??It[t.type]}></ha-icon><span class="nm">${e}</span
          ><span class="v"></span>${t.soc_entity||t.forecast_entity?X`<span class="s2"></span>`:q}
        </div>`})}
      <div
        class="n nh"
        data-n="h"
        data-l=${t.home.name??this.oi("home")}
        role="button"
        tabindex="0"
        style=${u({x:i.hx-i.r,y:i.hy-i.r,w:2*i.r,h:2*i.r,d:""},t.home.color??"var(--primary-color)")}
      >
        <ha-icon icon=${t.home.icon??"mdi:home"}></ha-icon><span class="v"></span
        ><span class="s2"></span>
      </div>
      ${v.map(({row:s,i:o,name:r,color:n,icon:h})=>{const a=s.ci>=0?t.consumers[s.ci]:void 0;return X`<div
          class="n nc ${s.head?"head":""}"
          data-n=${s.id}
          data-i=${o}
          data-l=${r}
          ?data-k=${y&&!s.head&&"u"!==s.kind}
          role="button"
          tabindex="0"
          aria-expanded=${s.members&&!e?String(s.head):q}
          style=${u(i.rows[o],n)}
        >
          <ha-icon icon=${s.head?"mdi:chevron-down":h}></ha-icon
          ><span class="nm">${r}</span>${s.head||c||e&&!this.D?q:X`<span class="s2"></span>`}<span class="v"></span>${a?.control_entity&&!e?X`<button
                  class="ct"
                  data-c=${s.ci}
                  title=${this.oi("control")}
                  aria-label=${this.oi("control")+": "+r}
                >
                  <ha-icon icon="mdi:power"></ha-icon>
                </button>`:q}
        </div>`})}
    </div>`}updated(){const t=this.renderRoot,i=i=>Array.from(t.querySelectorAll(i));if(this.st=t.querySelector("ha-card"),this.et=t.querySelector(".stage"),this.wt=null,this.Y=i("[data-x]"),this.H=[],this.nt=this.lt=this.vt="",this.dt="\0",this.bt=0,this.Et=!0,"mini"===this.Ti||"tile"===this.Ti)return this.G=[],void(this.Hi&&this.Bi(this.Hi));const s=/* @__PURE__ */new Map;for(const n of i("[data-f]"))s.set(n.dataset.f,n);const e=/* @__PURE__ */new Map;for(const n of i("[data-p]")){const t=e.get(n.dataset.p);t?t.push(n):e.set(n.dataset.p,[n]),n.removeAttribute("on")}const o=new Map(this.G.map(t=>[t.id,t.cur])),r=!!this.et?.classList.contains("dense");this.G=i("[data-n]").map(t=>{const i=t.dataset.n,n="h"===i?1:"s"===i[0]?0:2,h=o.get(i)??0;return t.removeAttribute("on"),s.get(i)?.removeAttribute("on"),{id:i,kind:n,i:Number(2===n?t.dataset.i:i.slice(1)),name:t.dataset.l??"",el:t,v:t.querySelector(".v"),s:t.querySelector(".s2")??(r&&2===n?t.querySelector(".nm"):null),sa:r&&2===n,f:s.get(i)??null,p:e.get(i)??[],sp:t.hasAttribute("data-k"),c:t.querySelector(".ct"),cur:h,from:h,to:h,na:!1,fresh:!o.has(i),txt:"",aria:"",w:-1,lv:-1,bits:-1,sub:null,cref:null}}),this.et?.removeAttribute("hl"),this.et?.toggleAttribute("paused",!this.K),this.ot=i("linearGradient").map(t=>Array.from(t.children)),this.rt=i(".rg"),this.ht=t.querySelector(".st"),this.ct=t.querySelector(".bd"),this.ut=i(".cv").map(t=>({el:t,ref:null})),this.ft=t.querySelector(".cc"),this.gt=t.querySelector(".cs"),this.yt=t.querySelector(".sky"),this.Ft=i(".dv"),!this.D&&this.Rt&&(this.Rt=!1),this.st?.toggleAttribute("today",this.Rt),this.ts(),this.Hi&&this._L&&(this.Vi(this.Hi,!1),this.Yt())}};Bt.styles=Pt,customElements.get("powerweave-card")||(customElements.define("powerweave-card",Bt),((qt=window).customCards??(qt.customCards=[])).push({type:"powerweave-card",name:"PowerWeave",description:"Power flow with unlimited consumers, origin tracking and a time machine",preview:!0,documentationURL:"https://github.com/horizonteroot/powerweave-card"}),console.info("%c POWERWEAVE %c v0.2.0 ","background:#006fff;color:#fff",""));export{Bt as PowerWeaveCard};