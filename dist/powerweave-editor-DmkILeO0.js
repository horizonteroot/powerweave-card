var e={"sec.sources":"Sources","sec.home":"Home","sec.consumers":"Consumers","sec.groups":"Groups","sec.display":"Display","sec.effects":"Effects","sec.chips":"Header chips","sec.performance":"Performance","sec.import":"Import from power-flow-card-plus",add:"Add",duplicate:"Duplicate",delete:"Delete",up:"Move up",down:"Move down",drag:"Drag to reorder",untitled:"(not set)","import.help":"Paste the YAML of a power-flow-card-plus card. It replaces the sources, home and consumers of this card.","import.button":"Convert","import.ok":"Imported {0} sources and {1} consumers.","import.error":"Could not import: {0}",solar:"Solar",grid:"Grid",battery:"Battery",generator:"Generator",auto:"Automatic",wide:"Wide",compact:"Compact",proportional:"Proportional",priority:"Solar first","l.type":"Type","l.entity":"Power entity","h.entity":"Sensor in W or kW. Grid: positive is import. Battery: positive is discharge.","l.import_entity":"Import entity","h.import_entity":"Use instead of the power entity when import and export are separate sensors.","l.export_entity":"Export entity","l.discharge_entity":"Discharge entity","h.discharge_entity":"Use instead of the power entity when charge and discharge are separate sensors.","l.charge_entity":"Charge entity","l.soc_entity":"State of charge entity","l.forecast_entity":"Forecast entity","h.forecast_entity":"Expected power now (Solcast, Forecast.Solar). Shown next to the source and as a ghost line in the time machine.","l.name":"Name","l.icon":"Icon","l.color":"Color","h.color":"Any CSS color, for example #ff9800 or var(--accent-color).","l.invert":"Invert sign","l.tap_action":"Tap action","l.hold_action":"Hold action","l.group":"Group","h.group":"Id of the group this consumer belongs to.","l.secondary_entity":"Secondary entity","h.secondary_entity":"Extra value shown under the name, such as a temperature or a state of charge.","l.solar_first":"Solar first","h.solar_first":'With the "Solar first" origin model this consumer absorbs solar power before the rest.',"l.id":"Id","h.id":'Short identifier used in the "Group" field of the consumers.',"l.collapsed":"Collapsed by default","h.collapsed":"Each device remembers whether you opened or closed the group.","l.title":"Title","l.layout":"Layout","h.layout":"Automatic switches to the compact vertical layout on narrow cards.","l.compact_width":"Compact below (px)","h.compact_width":"Card width under which the automatic layout becomes compact.","l.show_status":"Show status text","h.show_status":"Self-sufficiency and grid import or export under the title.","l.max_visible":"Maximum visible consumers","h.max_visible":'The rest are folded into "Others".',"l.min_power":"Minimum power (W)","h.min_power":'Consumers under this power are folded into "Others".',"l.show_untracked":"Show untracked consumption","h.show_untracked":"Home power that no consumer accounts for.","l.untracked_min_power":"Untracked threshold (W)","h.untracked_min_power":"Hide the untracked row under this power.","l.sort_by_power":"Sort by power","l.sort_hysteresis":"Sort hysteresis (%)","h.sort_hysteresis":"Two rows only swap when the difference is larger than this.","l.sort_hold":"Sort hold (s)","h.sort_hold":"…and has lasted at least this long, so the list does not jump.","l.kilo_threshold":"Switch to kW from (W)","l.watt_decimals":"Decimals in W","l.kilo_decimals":"Decimals in kW","l.flow_min_width":"Minimum flow width (px)","l.flow_max_width":"Maximum flow width (px)","h.flow_max_width":"Width of a flow that carries all the power.","l.particles":"Animated particles","h.particles":"Dots moving along each flow. Always off when the device asks for reduced motion.","l.particle_duration_min":"Fastest particle cycle (s)","h.particle_duration_min":"Cycle time at the reference power or above.","l.particle_duration_max":"Slowest particle cycle (s)","h.particle_duration_max":"Cycle time near 0 W.","l.particle_reference_power":"Reference power (W)","h.particle_reference_power":"Power at which particles reach their top speed.","l.origin_tracking":"Origin tracking","h.origin_tracking":'Colors each consumer flow by where its power comes from and shows "% solar".',"l.origin_model":"Origin model","h.origin_model":"Proportional: every consumer gets the current mix. Solar first: flagged consumers absorb solar power first.","l.sky":"Sky and sun","h.sky":"Arc with the sun position, sunrise and sunset. Updated once a minute.","l.sun_entity":"Sun entity","l.sparklines":"Sparklines","h.sparklines":"Last-hour mini chart behind each consumer. Redrawn once a minute.","l.time_machine":"Time machine","h.time_machine":"Button that opens today's timeline. Its code and data load only when opened.","l.price_entity":"Price entity","h.price_entity":'Import price per kWh. Adds the "Cost now" and "Saved today" chips.',"l.export_price_entity":"Export price entity","h.export_price_entity":"Price paid per exported kWh.","l.update_interval":"Update interval (ms)","h.update_interval":"Minimum time between two screen updates, however fast the sensors report.","l.smoothing":"Smoothing (ms)","h.smoothing":"Length of the transition between values. 0 turns it off.","l.animation_fps":"Particle frame rate","h.animation_fps":"0 is smooth. On slow tablets try 15-20 to cut the drawing work."};function t(e){const t={};"string"==typeof e.name&&(t.name=e.name),"string"==typeof e.icon&&(t.icon=e.icon);const o="string"==typeof(r=e.color)?r:Array.isArray(r)&&r.length>=3?`rgb(${r.slice(0,3).join(",")})`:void 0;var r;return o&&(t.color=o),e.invert_state&&(t.invert=!0),e.tap_action&&(t.tap_action=e.tap_action),t}var o=/^("[^"]*"|'[^']*'|[^:]+?):(?:\s+(.*))?$/,r=/^-(\s|$)/;function i(e){let t="";for(let o=0;o<e.length;o++){const r=e[o];if(t)r===t&&(t="");else if('"'===r||"'"===r)t=r;else if("#"===r&&(0===o||/\s/.test(e[o-1])))return e.slice(0,o)}return e}function a(e){const t=/^(["'])(.*)\1$/.exec(e);return t?t[2]:e}function s(e){if(/^(["']).*\1$/.test(e))return a(e);if("true"===e||"false"===e)return"true"===e;if("null"===e||"~"===e)return null;if(/^-?\d+(\.\d+)?$/.test(e))return Number(e);if(/^[[{]/.test(e))try{return JSON.parse(e)}catch{if(e.startsWith("[")&&e.endsWith("]"))return e.slice(1,-1).split(",").map(e=>e.trim()).filter(Boolean).map(s)}return e}var n={en:e,es:{"sec.sources":"Fuentes","sec.home":"Casa","sec.consumers":"Consumos","sec.groups":"Grupos","sec.display":"Presentación","sec.effects":"Efectos","sec.chips":"Chips de cabecera","sec.performance":"Rendimiento","sec.import":"Importar de power-flow-card-plus",add:"Añadir",duplicate:"Duplicar",delete:"Borrar",up:"Subir",down:"Bajar",drag:"Arrastra para reordenar",untitled:"(sin definir)","import.help":"Pega el YAML de una tarjeta power-flow-card-plus. Sustituye las fuentes, la casa y los consumos de esta tarjeta.","import.button":"Convertir","import.ok":"Importadas {0} fuentes y {1} consumos.","import.error":"No se pudo importar: {0}",solar:"Solar",grid:"Red",battery:"Batería",generator:"Generador",auto:"Automática",wide:"Ancha",compact:"Compacta",proportional:"Proporcional",priority:"Solar primero","l.type":"Tipo","l.entity":"Entidad de potencia","h.entity":"Sensor en W o kW. Red: positivo es importación. Batería: positivo es descarga.","l.import_entity":"Entidad de importación","h.import_entity":"Úsala en lugar de la entidad de potencia si importación y exportación son sensores distintos.","l.export_entity":"Entidad de exportación","l.discharge_entity":"Entidad de descarga","h.discharge_entity":"Úsala en lugar de la entidad de potencia si carga y descarga son sensores distintos.","l.charge_entity":"Entidad de carga","l.soc_entity":"Entidad de estado de carga","l.forecast_entity":"Entidad de previsión","h.forecast_entity":"Potencia prevista ahora (Solcast, Forecast.Solar). Se muestra junto a la fuente y como línea fantasma en la máquina del tiempo.","l.name":"Nombre","l.icon":"Icono","l.color":"Color","h.color":"Cualquier color CSS, por ejemplo #ff9800 o var(--accent-color).","l.invert":"Invertir signo","l.tap_action":"Acción al tocar","l.hold_action":"Acción al mantener","l.group":"Grupo","h.group":"Id del grupo al que pertenece este consumo.","l.secondary_entity":"Entidad secundaria","h.secondary_entity":"Valor extra bajo el nombre, como una temperatura o un estado de carga.","l.solar_first":"Solar primero","h.solar_first":"Con el modelo de origen «Solar primero», este consumo absorbe la solar antes que el resto.","l.id":"Id","h.id":"Identificador corto que se usa en el campo «Grupo» de los consumos.","l.collapsed":"Plegado por defecto","h.collapsed":"Cada dispositivo recuerda si abriste o cerraste el grupo.","l.title":"Título","l.layout":"Disposición","h.layout":"Automática cambia a la disposición vertical compacta en tarjetas estrechas.","l.compact_width":"Compacta por debajo de (px)","h.compact_width":"Ancho de tarjeta bajo el que la disposición automática pasa a compacta.","l.show_status":"Mostrar texto de estado","h.show_status":"Autosuficiencia e importación o exportación de red bajo el título.","l.max_visible":"Máximo de consumos visibles","h.max_visible":"El resto se agrupa en «Otros».","l.min_power":"Potencia mínima (W)","h.min_power":"Los consumos por debajo de esta potencia se agrupan en «Otros».","l.show_untracked":"Mostrar consumo sin medir","h.show_untracked":"Potencia de la casa que ningún consumo explica.","l.untracked_min_power":"Umbral de «Sin medir» (W)","h.untracked_min_power":"Oculta la fila «Sin medir» por debajo de esta potencia.","l.sort_by_power":"Ordenar por potencia","l.sort_hysteresis":"Histéresis de orden (%)","h.sort_hysteresis":"Dos filas solo se intercambian si la diferencia supera este valor.","l.sort_hold":"Espera de orden (s)","h.sort_hold":"…y se mantiene al menos este tiempo, para que la lista no salte.","l.kilo_threshold":"Pasar a kW desde (W)","l.watt_decimals":"Decimales en W","l.kilo_decimals":"Decimales en kW","l.flow_min_width":"Grosor mínimo del flujo (px)","l.flow_max_width":"Grosor máximo del flujo (px)","h.flow_max_width":"Grosor de un flujo que lleva toda la potencia.","l.particles":"Partículas animadas","h.particles":"Puntos que recorren cada flujo. Siempre apagadas si el dispositivo pide menos movimiento.","l.particle_duration_min":"Ciclo más rápido (s)","h.particle_duration_min":"Duración del ciclo a la potencia de referencia o más.","l.particle_duration_max":"Ciclo más lento (s)","h.particle_duration_max":"Duración del ciclo cerca de 0 W.","l.particle_reference_power":"Potencia de referencia (W)","h.particle_reference_power":"Potencia a la que las partículas alcanzan su velocidad máxima.","l.origin_tracking":"Rastreo de origen","h.origin_tracking":"Colorea el flujo de cada consumo según de dónde viene su potencia y muestra «% solar».","l.origin_model":"Modelo de origen","h.origin_model":"Proporcional: cada consumo recibe la mezcla actual. Solar primero: los consumos marcados absorben antes la solar.","l.sky":"Cielo y sol","h.sky":"Arco con la posición del sol, amanecer y atardecer. Se actualiza una vez por minuto.","l.sun_entity":"Entidad del sol","l.sparklines":"Minigráficas","h.sparklines":"Minigráfica de la última hora detrás de cada consumo. Se redibuja una vez por minuto.","l.time_machine":"Máquina del tiempo","h.time_machine":"Botón que abre la línea de tiempo de hoy. Su código y sus datos solo se cargan al abrirla.","l.price_entity":"Entidad de precio","h.price_entity":"Precio de importación por kWh. Añade los chips «Coste actual» y «Ahorro de hoy».","l.export_price_entity":"Entidad de precio de exportación","h.export_price_entity":"Precio que te pagan por kWh exportado.","l.update_interval":"Intervalo de actualización (ms)","h.update_interval":"Tiempo mínimo entre dos actualizaciones de pantalla, por rápido que informen los sensores.","l.smoothing":"Suavizado (ms)","h.smoothing":"Duración de la transición entre valores. 0 lo desactiva.","l.animation_fps":"Fotogramas de las partículas","h.animation_fps":"0 es fluido. En tablets lentas prueba 15-20 para reducir el trabajo de dibujo."}},l={entity:{filter:{domain:"sensor",device_class:"power"}}},c=e=>({entity:{filter:{domain:"sensor",device_class:e}}}),d={entity:{}},p={text:{}},h={boolean:{}},m={ui_action:{}},u=(e,t,o=1)=>({number:{min:e,max:t,step:o,mode:"box"}}),_=(e,t,o=!1)=>({name:e,selector:t,required:o}),f=[_("name",p),_("icon",{icon:{}}),_("color",p)],y=[_("tap_action",m),_("hold_action",m)];function w(m,w){var g;if(customElements.get("powerweave-card-editor"))return;const{LitElement:b,html:x,css:v,nothing:k}=m;class $ extends b{constructor(){super(),this.t=t=>{const o=this.hass?.locale?.language??this.hass?.language??"en";return(n[o]??n[o.split("-")[0]]??e)[t]??e[t]??""},this.o=e=>this.t("l."+e.name)||e.name,this.i=e=>this.t("h."+e.name)||void 0,this.l=()=>{const e=this.renderRoot.querySelector("textarea").value;try{const n=(e=>{const o=e,r=o?.entities;if(!r||"object"!=typeof r)throw new Error('Not a power-flow-card-plus configuration: "entities" is missing');const i={type:"custom:powerweave-card"};"string"==typeof o.title&&(i.title=o.title);const a=[],s=(e,o,i)=>{const s=r[e];if(!s?.entity)return;const n={type:e,...t(s)};"string"==typeof s.entity?n.entity=s.entity:(s.entity.consumption&&(n[o]=s.entity.consumption),s.entity.production&&(n[i]=s.entity.production)),"battery"===e&&"string"==typeof s.state_of_charge&&(n.soc_entity=s.state_of_charge),a.push(n)};s("solar","entity","entity"),s("grid","import_entity","export_entity"),s("battery","discharge_entity","charge_entity"),a.length&&(i.sources=a);const n=r.home;"string"==typeof n?.entity&&(i.home={entity:n.entity,...t(n)});const l=Array.isArray(r.individual)?[...r.individual]:[];for(const t of["individual1","individual2"])r[t]&&l.push(r[t]);const c=[];for(const p of l){if("string"!=typeof p?.entity)continue;const e={entity:p.entity,...t(p)};"string"==typeof p.secondary_info?.entity&&(e.secondary_entity=p.secondary_info.entity),c.push(e)}c.length&&(i.consumers=c);const d=(e,t)=>{"number"==typeof o[e]&&(i[t]=o[e])};return d("watt_threshold","kilo_threshold"),d("kw_decimals","kilo_decimals"),d("w_decimals","watt_decimals"),d("min_flow_rate","particle_duration_min"),d("max_flow_rate","particle_duration_max"),i})((e=>{const t=e.trim();if(t.startsWith("{"))return JSON.parse(t);const n=[];for(const o of e.split(/\r?\n/)){const e=i(o).trimEnd();e.trim()&&"---"!==e.trim()&&n.push({indent:e.search(/\S/),text:e.trim()})}let l=0;const c=e=>l<n.length&&n[l].indent===e&&r.test(n[l].text),d=e=>{if(c(e)){const t=[];for(;c(e);){const r=n[l],i=r.text.slice(1).trim();if(i)if(o.test(i)&&!/^(["']).*\1$/.test(i)){const o=e+r.text.length-i.length;n[l]={indent:o,text:i},t.push(d(o))}else l++,t.push(s(i));else l++,t.push(l<n.length&&n[l].indent>e?d(n[l].indent):null)}return t}const t={};for(;l<n.length&&n[l].indent===e&&!r.test(n[l].text);){const r=o.exec(n[l].text);if(!r)throw new Error(`Cannot read line: ${n[l].text}`);l++;const i=r[2];i?t[a(r[1])]=s(i):l<n.length&&n[l].indent>e?t[a(r[1])]=d(n[l].indent):t[a(r[1])]=c(e)?d(e):null}if(l<n.length&&n[l].indent>e)throw new Error(`Unexpected indentation: ${n[l].text}`);return t};return n.length?d(n[0].indent):null})(e)),l={...this.p,...n};for(const e of["sources","home","consumers"])e in n||delete l[e];this.h(l),this.m=this.t("import.ok").replace("{0}",String(n.sources?.length??0)).replace("{1}",String(n.consumers?.length??0))}catch(n){this.m=this.t("import.error").replace("{0}",n.message)}},this.u="",this.m=""}setConfig(e){this.p=e}_(e,t){return _(e,{select:{mode:"dropdown",options:t.map(e=>({value:e,label:this.t(e)}))}})}h(e){const t={};for(const[o,r]of Object.entries(e))""===r||null==r||Array.isArray(r)&&!r.length||w[o]===r||(t[o]=r);this.p=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}v(e){return this.p?.[e]??[]}k(e,t){this.h({...this.p,[e]:t})}$(e,t,o){const r=[...this.v(e)];o<0||o>=r.length||t===o||(r.splice(o,0,r.splice(t,1)[0]),this.u="",this.k(e,r))}S(e,t){if("sources"===e){const e=[this._("type",["solar","grid","battery","generator"])];return e[0].required=!0,e.push(_("entity",l)),"grid"===t.type&&e.push(_("import_entity",l),_("export_entity",l)),"battery"===t.type&&e.push(_("discharge_entity",l),_("charge_entity",l),_("soc_entity",c("battery"))),"solar"===t.type&&e.push(_("forecast_entity",l)),[...e,...f,_("invert",h),...y]}if("consumers"===e){const e=this.v("groups").map(e=>({value:e.id,label:e.name??e.id}));return[_("entity",l,!0),...f,_("group",{select:{mode:"dropdown",custom_value:!0,options:e}}),_("secondary_entity",d),_("solar_first",h),_("invert",h),...y]}return"groups"===e?[_("id",p,!0),...f,_("collapsed",h)]:[_("entity",c("energy"),!0),_("name",p),_("icon",{icon:{}})]}C(e,t,o){return x`<ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${t}
        .computeLabel=${this.o}
        .computeHelper=${this.i}
        @value-changed=${e=>{e.stopPropagation(),o(e.detail.value)}}
      ></ha-form>`}W(e,t){const o=this.v(e),r=(e,t,o)=>x`<button title=${this.t(t)} aria-label=${this.t(t)} @click=${o}>
          <ha-icon icon=${e}></ha-icon>
        </button>`;return x`${o.map((t,i)=>{const a=e+i,s=this.hass?.states[t.entity??""],n=t.name??s?.attributes.friendly_name??t.entity??t.id??(t.type?this.t(t.type):this.t("untitled"));return x`<div
              class="it"
              draggable="true"
              @dragstart=${t=>{this.A={key:e,index:i},t.dataTransfer?.setData("text/plain",a)}}
              @dragover=${t=>{this.A?.key===e&&(t.preventDefault(),t.currentTarget.setAttribute("over",""))}}
              @dragleave=${e=>e.currentTarget.removeAttribute("over")}
              @drop=${t=>{t.preventDefault(),t.currentTarget.removeAttribute("over"),this.A?.key===e&&this.$(e,this.A.index,i),this.A=void 0}}
            >
              <ha-icon class="hdl" icon="mdi:drag" title=${this.t("drag")}></ha-icon>
              <button
                class="ttl"
                aria-expanded=${this.u===a}
                @click=${()=>this.u=this.u===a?"":a}
              >
                ${n}
              </button>
              ${r("mdi:arrow-up","up",()=>this.$(e,i,i-1))}
              ${r("mdi:arrow-down","down",()=>this.$(e,i,i+1))}
              ${r("mdi:content-copy","duplicate",()=>{const r=[...o];r.splice(i+1,0,{...t}),this.k(e,r)})}
              ${r("mdi:delete-outline","delete",()=>{this.u="",this.k(e,o.filter((e,t)=>t!==i))})}
            </div>
            ${this.u===a?this.C(t,this.S(e,t),t=>{const r=[...o];r[i]=t,this.k(e,r)}):k}`})}
        <button
          class="add"
          @click=${()=>{this.u=e+o.length,this.k(e,[...o,t])}}
        >
          + ${this.t("add")}
        </button>`}render(){const e=this.p;if(!e||!this.hass)return k;const t={...w,...e},o=(e,t,o=!1)=>x`<ha-expansion-panel outlined .expanded=${o} .header=${this.t("sec."+e)}>
          ${t}
        </ha-expansion-panel>`,r=e=>this.C(t,e,e=>this.h(e));return x`
        ${o("sources",this.W("sources",{type:"solar"}),!0)}
        ${o("home",this.C(e.home??{},[_("entity",l),...f,...y],t=>this.h({...e,home:t})))}
        ${o("consumers",this.W("consumers",{}),!0)}
        ${o("groups",this.W("groups",{id:"group"+(this.v("groups").length+1)}))}
        ${o("display",x`${r([_("title",p),this._("layout",["auto","wide","compact"]),_("compact_width",u(200,1200)),_("show_status",h),_("max_visible",u(1,200)),_("min_power",u(0,1e5)),_("show_untracked",h),_("untracked_min_power",u(0,1e5)),_("sort_by_power",h),_("sort_hysteresis",u(0,100)),_("sort_hold",u(0,3600)),_("kilo_threshold",u(0,1e6)),_("watt_decimals",u(0,3)),_("kilo_decimals",u(0,3)),_("flow_min_width",u(.5,20,.5)),_("flow_max_width",u(1,40,.5))])}
            <h4>${this.t("sec.chips")}</h4>
            ${this.W("chips",{})}`)}
        ${o("effects",r([_("origin_tracking",h),this._("origin_model",["proportional","priority"]),_("sky",h),_("sun_entity",{entity:{filter:{domain:"sun"}}}),_("sparklines",h),_("time_machine",h),_("price_entity",d),_("export_price_entity",d),_("particles",h),_("particle_duration_min",u(.1,10,.1)),_("particle_duration_max",u(.1,30,.1)),_("particle_reference_power",u(100,1e5,100))]))}
        ${o("performance",r([_("update_interval",u(0,1e4,50)),_("smoothing",u(0,2e3,50)),_("animation_fps",u(0,60))]))}
        ${o("import",x`<p>${this.t("import.help")}</p>
            <textarea spellcheck="false" aria-label=${this.t("sec.import")}></textarea>
            <button class="add" @click=${this.l}>${this.t("import.button")}</button>
            <p role="status">${this.m}</p>`)}
      `}}(g=$).properties={hass:{attribute:!1},p:{state:!0},u:{state:!0},m:{state:!0}},g.styles=v`
      ha-expansion-panel {
        display: block;
        margin-bottom: 8px;
      }
      .it {
        display: flex;
        align-items: center;
        gap: 2px;
        margin-top: 6px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .it[over] {
        outline: 2px dashed var(--primary-color);
      }
      .it ha-icon {
        --mdc-icon-size: 18px;
      }
      .hdl {
        padding: 6px;
        cursor: grab;
        color: var(--secondary-text-color);
      }
      button {
        border: 0;
        padding: 8px 6px;
        font: inherit;
        color: var(--primary-text-color);
        background: none;
        cursor: pointer;
      }
      .ttl {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-align: left;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .add {
        margin-top: 8px;
        color: var(--primary-color);
        font-weight: 500;
      }
      ha-form {
        display: block;
        padding: 8px 0 12px;
      }
      textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 140px;
        font-family: var(--code-font-family, monospace);
      }
      h4 {
        margin: 12px 0 0;
      }
      p {
        margin: 6px 0;
        color: var(--secondary-text-color);
      }
    `,customElements.define("powerweave-card-editor",$)}export{w as define};