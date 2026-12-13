var e={"sec.sources":"Sources","sec.home":"Home","sec.consumers":"Consumers","sec.groups":"Groups","sec.chips":"Header chips","sec.performance":"Performance","sec.import":"Import from power-flow-card-plus",add:"Add",duplicate:"Duplicate",delete:"Delete",up:"Move up",down:"Move down",drag:"Drag to reorder",untitled:"(not set)","import.help":"Paste the YAML of a power-flow-card-plus card. It replaces the sources, home and consumers of this card.","import.button":"Convert","import.ok":"Imported {0} sources and {1} consumers.","import.error":"Could not import: {0}",solar:"Solar",grid:"Grid",battery:"Battery",generator:"Generator",auto:"Automatic",wide:"Wide",compact:"Compact",proportional:"Proportional",priority:"Solar first","l.type":"Type","l.entity":"Power entity","h.entity":"Sensor in W or kW. Grid: positive is import. Battery: positive is discharge.","l.import_entity":"Import entity","h.import_entity":"Use instead of the power entity when import and export are separate sensors.","l.export_entity":"Export entity","l.discharge_entity":"Discharge entity","h.discharge_entity":"Use instead of the power entity when charge and discharge are separate sensors.","l.charge_entity":"Charge entity","l.soc_entity":"State of charge entity","l.forecast_entity":"Forecast entity","h.forecast_entity":"Expected power now (Solcast, Forecast.Solar). Shown next to the source and as a ghost line in the time machine.","l.name":"Name","l.icon":"Icon","l.color":"Color","h.color":"Any CSS color, for example #ff9800 or var(--accent-color).","l.invert":"Invert sign","l.tap_action":"Tap action","l.hold_action":"Hold action","l.group":"Group","h.group":"Id of the group this consumer belongs to.","l.secondary_entity":"Secondary entity","h.secondary_entity":"Extra value shown under the name, such as a temperature or a state of charge.","l.solar_first":"Solar first","h.solar_first":'With the "Solar first" origin model this consumer absorbs solar power before the rest.',"l.id":"Id","h.id":'Short identifier used in the "Group" field of the consumers.',"l.collapsed":"Collapsed by default","h.collapsed":"Each device remembers whether you opened or closed the group.","l.title":"Title","l.compact_width":"Vertical below (px)","h.compact_width":"Card width under which the compact layout stacks vertically.","l.show_status":"Show status text","h.show_status":"Self-sufficiency and grid import or export under the title.","l.max_visible":"Maximum visible consumers","h.max_visible":'The rest are folded into "Others".',"l.min_power":"Minimum power (W)","h.min_power":'Consumers under this power are folded into "Others".',"l.show_untracked":"Show untracked consumption","h.show_untracked":"Home power that no consumer accounts for.","l.untracked_min_power":"Untracked threshold (W)","h.untracked_min_power":"Hide the untracked row under this power.","l.sort_by_power":"Sort by power","l.sort_hysteresis":"Sort hysteresis (%)","h.sort_hysteresis":"Two rows only swap when the difference is larger than this.","l.sort_hold":"Sort hold (s)","h.sort_hold":"…and has lasted at least this long, so the list does not jump.","l.kilo_threshold":"Switch to kW from (W)","l.watt_decimals":"Decimals in W","l.kilo_decimals":"Decimals in kW","l.flow_min_width":"Minimum flow width (px)","l.flow_max_width":"Maximum flow width (px)","h.flow_max_width":"Width of a flow that carries all the power.","l.particles":"Animated particles","h.particles":'Dots moving along each flow. Off in lite performance, and in the compact layout unless the performance mode is "Full" or "Reduced".',"l.particle_duration_min":"Fastest particle cycle (s)","h.particle_duration_min":"Cycle time at the reference power or above.","l.particle_duration_max":"Slowest particle cycle (s)","h.particle_duration_max":"Cycle time near 0 W.","l.particle_reference_power":"Reference power (W)","h.particle_reference_power":"Power at which particles reach their top speed.","l.origin_tracking":"Origin tracking","h.origin_tracking":'Colors each consumer flow by where its power comes from and shows "% solar".',"l.origin_model":"Origin model","h.origin_model":"Proportional: every consumer gets the current mix. Solar first: flagged consumers absorb solar power first.","l.sky":"Sky and sun","h.sky":"Arc with the sun position, sunrise and sunset. Updated once a minute. On by default only in the wide layout.","l.sun_entity":"Sun entity","l.sparklines":"Sparklines","h.sparklines":"Last-hour mini chart behind each consumer, redrawn once a minute. On by default only in the wide layout; its history loads when the card is visible.","l.time_machine":"Time machine","h.time_machine":"Button that opens today's timeline. Its code and data load only when opened. On by default only in the wide layout.","l.price_entity":"Price entity","h.price_entity":'Import price per kWh. Adds the "Cost now" and "Saved today" chips and the day\'s cost.',"l.export_price_entity":"Export price entity","h.export_price_entity":"Price paid per exported kWh.","l.update_interval":"Update interval (ms)","h.update_interval":"Minimum time between two screen updates, however fast the sensors report.","l.smoothing":"Smoothing (ms)","h.smoothing":"Length of the transition between values. 0 turns it off.","sec.layout":"Layout","sec.origin":"Origin tracing","sec.sky":"Sky","sec.money":"Money","sec.time":"Time machine","sec.focus":"Focus","sec.moments":"Moments","sec.ambient":"Ambient","sec.style":"Style",mini:"Mini",tile:"Tile",horizontal:"Horizontal",vertical:"Vertical",normal:"Normal",ambient:"Ambient",aurora:"Aurora",minimal:"Minimal",blueprint:"Blueprint",full:"Full",lite:"Lite",reduced:"Reduced",level_now:"On this device right now: {level}.",home:"Home",self_consumption:"Self-consumption","layout.help":"The card picks a layout from its own width and height, not from the window. Choose one to pin it.","layout.any":"any size","layout.auto":"Automatic: wide from 640 px, compact from 360 px, mini below that or in 3 rows or fewer, tile in 2 rows or fewer.","layout.wide":"Wide: everything, for desktop. In a panel view it adds a column with today's totals. Recommended: the full width, 640 px or more.","layout.compact":'Compact: sources, home and the top 5 consumers plus "Others" and "Untracked". A button opens the wide view. Recommended: 12 columns × 6 rows (about 400 × 376 px).',"layout.mini":"Mini: one row with solar, grid and home, and the top 3 consumers as bars. Nothing is animated. Recommended: 12 columns × 3 rows.","layout.tile":"Tile: one metric with a context line. Nothing is animated. Recommended: 4 or 6 columns × 2 rows.","l.metric":"Tile metric","h.metric":"Value shown by the tile layout.","l.orientation":"Compact orientation","h.orientation":"Automatic stacks the compact layout vertically on narrow cards with free height, such as on a phone.","l.outage_entity":"Grid outage entity","h.outage_entity":"Binary sensor that is on during an outage. Without it, an unavailable grid power counts as an outage.","l.control_entity":"Control entity","h.control_entity":"Switch, input boolean or button. Adds a toggle to the consumer in the wide layout and in the focus view.","l.control_confirm":"Ask before switching","l.threshold":"Pulse threshold (W)","h.threshold":"This consumer pulses once when it rises above this power. Empty uses the card's threshold.","l.focus":"Focus view on tap","h.focus":'Tapping a consumer opens its detail view: power, energy and solar share today, 24 h chart and control. A tap action set on the consumer wins; use the "focus" action in YAML for single consumers.',"l.moments":"Moments","h.moments":'Pulse when a consumer starts, and the "100 % solar" or "Exporting" badge in the header. Off in lite performance.',"l.pulse_threshold":"Pulse threshold (W)","h.pulse_threshold":"A consumer pulses once when it rises above this power.","l.confetti":"Confetti on a 100 % solar day","h.confetti":"A short burst at sunset, once, when the home took nothing from the grid all day. Never with reduced motion.","l.display_mode":"Display mode","h.display_mode":"Ambient is meant for wall tablets: large figures, no borders, dimmed at night and shifted a pixel or two every two minutes.","l.style":"Style","h.style":"All three follow the light or dark theme of Home Assistant.","l.performance_mode":"Performance mode","h.performance_mode":"Automatic starts with every effect and measures how smoothly the device draws: with sustained stutter it goes down to reduced, and to lite if the stutter goes on. Reduced motion or data saving go straight to lite. Reduced has half the particles, only on the larger flows. Lite has no particles, animated figures or moments.","l.debug":"Debug messages","h.debug":"Writes to the browser console the performance level in effect, why it was chosen and the browser's user agent."};function o(e){const o={};"string"==typeof e.name&&(o.name=e.name),"string"==typeof e.icon&&(o.icon=e.icon);const t="string"==typeof(i=e.color)?i:Array.isArray(i)&&i.length>=3?`rgb(${i.slice(0,3).join(",")})`:void 0;var i;return t&&(o.color=t),e.invert_state&&(o.invert=!0),e.tap_action&&(o.tap_action=e.tap_action),o}var t=/^("[^"]*"|'[^']*'|[^:]+?):(?:\s+(.*))?$/,i=/^-(\s|$)/;function a(e){let o="";for(let t=0;t<e.length;t++){const i=e[t];if(o)i===o&&(o="");else if('"'===i||"'"===i)o=i;else if("#"===i&&(0===t||/\s/.test(e[t-1])))return e.slice(0,t)}return e}function r(e){const o=/^(["'])(.*)\1$/.exec(e);return o?o[2]:e}function n(e){if(/^(["']).*\1$/.test(e))return r(e);if("true"===e||"false"===e)return"true"===e;if("null"===e||"~"===e)return null;if(/^-?\d+(\.\d+)?$/.test(e))return Number(e);if(/^[[{]/.test(e))try{return JSON.parse(e)}catch{if(e.startsWith("[")&&e.endsWith("]"))return e.slice(1,-1).split(",").map(e=>e.trim()).filter(Boolean).map(n)}return e}var s={en:e,es:{"sec.sources":"Fuentes","sec.home":"Casa","sec.consumers":"Consumos","sec.groups":"Grupos","sec.chips":"Chips de cabecera","sec.performance":"Rendimiento","sec.import":"Importar de power-flow-card-plus",add:"Añadir",duplicate:"Duplicar",delete:"Borrar",up:"Subir",down:"Bajar",drag:"Arrastra para reordenar",untitled:"(sin definir)","import.help":"Pega el YAML de una tarjeta power-flow-card-plus. Sustituye las fuentes, la casa y los consumos de esta tarjeta.","import.button":"Convertir","import.ok":"Importadas {0} fuentes y {1} consumos.","import.error":"No se pudo importar: {0}",solar:"Solar",grid:"Red",battery:"Batería",generator:"Generador",auto:"Automática",wide:"Ancha",compact:"Compacta",proportional:"Proporcional",priority:"Solar primero","l.type":"Tipo","l.entity":"Entidad de potencia","h.entity":"Sensor en W o kW. Red: positivo es importación. Batería: positivo es descarga.","l.import_entity":"Entidad de importación","h.import_entity":"Úsala en lugar de la entidad de potencia si importación y exportación son sensores distintos.","l.export_entity":"Entidad de exportación","l.discharge_entity":"Entidad de descarga","h.discharge_entity":"Úsala en lugar de la entidad de potencia si carga y descarga son sensores distintos.","l.charge_entity":"Entidad de carga","l.soc_entity":"Entidad de estado de carga","l.forecast_entity":"Entidad de previsión","h.forecast_entity":"Potencia prevista ahora (Solcast, Forecast.Solar). Se muestra junto a la fuente y como línea fantasma en la máquina del tiempo.","l.name":"Nombre","l.icon":"Icono","l.color":"Color","h.color":"Cualquier color CSS, por ejemplo #ff9800 o var(--accent-color).","l.invert":"Invertir signo","l.tap_action":"Acción al tocar","l.hold_action":"Acción al mantener","l.group":"Grupo","h.group":"Id del grupo al que pertenece este consumo.","l.secondary_entity":"Entidad secundaria","h.secondary_entity":"Valor extra bajo el nombre, como una temperatura o un estado de carga.","l.solar_first":"Solar primero","h.solar_first":"Con el modelo de origen «Solar primero», este consumo absorbe la solar antes que el resto.","l.id":"Id","h.id":"Identificador corto que se usa en el campo «Grupo» de los consumos.","l.collapsed":"Plegado por defecto","h.collapsed":"Cada dispositivo recuerda si abriste o cerraste el grupo.","l.title":"Título","l.compact_width":"Vertical por debajo de (px)","h.compact_width":"Ancho de tarjeta por debajo del cual el diseño compacto se apila en vertical.","l.show_status":"Mostrar texto de estado","h.show_status":"Autosuficiencia e importación o exportación de red bajo el título.","l.max_visible":"Máximo de consumos visibles","h.max_visible":"El resto se agrupa en «Otros».","l.min_power":"Potencia mínima (W)","h.min_power":"Los consumos por debajo de esta potencia se agrupan en «Otros».","l.show_untracked":"Mostrar consumo sin medir","h.show_untracked":"Potencia de la casa que ningún consumo explica.","l.untracked_min_power":"Umbral de «Sin medir» (W)","h.untracked_min_power":"Oculta la fila «Sin medir» por debajo de esta potencia.","l.sort_by_power":"Ordenar por potencia","l.sort_hysteresis":"Histéresis de orden (%)","h.sort_hysteresis":"Dos filas solo se intercambian si la diferencia supera este valor.","l.sort_hold":"Espera de orden (s)","h.sort_hold":"…y se mantiene al menos este tiempo, para que la lista no salte.","l.kilo_threshold":"Pasar a kW desde (W)","l.watt_decimals":"Decimales en W","l.kilo_decimals":"Decimales en kW","l.flow_min_width":"Grosor mínimo del flujo (px)","l.flow_max_width":"Grosor máximo del flujo (px)","h.flow_max_width":"Grosor de un flujo que lleva toda la potencia.","l.particles":"Partículas animadas","h.particles":"Puntos que recorren cada flujo. Desactivadas en rendimiento ligero, y en el diseño compacto salvo que el modo de rendimiento sea «Completo» o «Reducido».","l.particle_duration_min":"Ciclo más rápido (s)","h.particle_duration_min":"Duración del ciclo a la potencia de referencia o más.","l.particle_duration_max":"Ciclo más lento (s)","h.particle_duration_max":"Duración del ciclo cerca de 0 W.","l.particle_reference_power":"Potencia de referencia (W)","h.particle_reference_power":"Potencia a la que las partículas alcanzan su velocidad máxima.","l.origin_tracking":"Rastreo de origen","h.origin_tracking":"Colorea el flujo de cada consumo según de dónde viene su potencia y muestra «% solar».","l.origin_model":"Modelo de origen","h.origin_model":"Proporcional: cada consumo recibe la mezcla actual. Solar primero: los consumos marcados absorben antes la solar.","l.sky":"Cielo y sol","h.sky":"Arco con la posición del sol, el amanecer y el atardecer. Se actualiza una vez por minuto. Activado por defecto solo en el diseño ancho.","l.sun_entity":"Entidad del sol","l.sparklines":"Minigráficas","h.sparklines":"Minigráfica de la última hora tras cada consumidor, redibujada una vez por minuto. Activada por defecto solo en el diseño ancho; su histórico se carga cuando la tarjeta es visible.","l.time_machine":"Máquina del tiempo","h.time_machine":"Botón que abre la línea de tiempo de hoy. Su código y sus datos solo se cargan al abrirla. Activada por defecto solo en el diseño ancho.","l.price_entity":"Entidad de precio","h.price_entity":"Precio de importación por kWh. Añade las fichas «Coste actual» y «Ahorro de hoy» y el coste del día.","l.export_price_entity":"Entidad de precio de exportación","h.export_price_entity":"Precio que te pagan por kWh exportado.","l.update_interval":"Intervalo de actualización (ms)","h.update_interval":"Tiempo mínimo entre dos actualizaciones de pantalla, por rápido que informen los sensores.","l.smoothing":"Suavizado (ms)","h.smoothing":"Duración de la transición entre valores. 0 lo desactiva.","sec.layout":"Diseño","sec.origin":"Trazado del origen","sec.sky":"Cielo","sec.money":"Dinero","sec.time":"Máquina del tiempo","sec.focus":"Foco","sec.moments":"Momentos","sec.ambient":"Ambiente","sec.style":"Estilo",mini:"Mini",tile:"Tesela",horizontal:"Horizontal",vertical:"Vertical",normal:"Normal",ambient:"Ambiente",aurora:"Aurora",minimal:"Minimalista",blueprint:"Plano técnico",full:"Completo",lite:"Ligero",reduced:"Reducido",level_now:"En este dispositivo ahora mismo: {level}.",home:"Casa",self_consumption:"Autoconsumo","layout.help":"La tarjeta elige el diseño según su propio ancho y alto, no según la ventana. Elige uno para fijarlo.","layout.any":"cualquier tamaño","layout.auto":"Automático: ancho desde 640 px, compacto desde 360 px, mini por debajo o con 3 filas o menos, tesela con 2 filas o menos.","layout.wide":"Ancho: todo, para escritorio. En una vista de panel añade una columna con los totales del día. Recomendado: todo el ancho, 640 px o más.","layout.compact":"Compacto: fuentes, casa y los 5 consumidores principales más «Otros» y «Sin medir». Un botón abre la vista ancha. Recomendado: 12 columnas × 6 filas (unos 400 × 376 px).","layout.mini":"Mini: una fila con solar, red y casa, y los 3 consumidores principales como barras. No anima nada. Recomendado: 12 columnas × 3 filas.","layout.tile":"Tesela: una métrica con una línea de contexto. No anima nada. Recomendado: 4 o 6 columnas × 2 filas.","l.metric":"Métrica de la tesela","h.metric":"Valor que muestra el diseño de tesela.","l.orientation":"Orientación del compacto","h.orientation":"Automático apila el diseño compacto en vertical en tarjetas estrechas con altura libre, como en un móvil.","l.outage_entity":"Entidad de corte de red","h.outage_entity":"Sensor binario que está activo durante un corte. Sin él, una potencia de red no disponible cuenta como corte.","l.control_entity":"Entidad de control","h.control_entity":"Interruptor, booleano o botón. Añade un conmutador al consumidor en el diseño ancho y en la vista de foco.","l.control_confirm":"Preguntar antes de conmutar","l.threshold":"Umbral del pulso (W)","h.threshold":"Este consumidor emite un pulso al superar esta potencia. Vacío usa el umbral de la tarjeta.","l.focus":"Vista de foco al tocar","h.focus":"Tocar un consumidor abre su detalle: potencia, energía y porcentaje solar de hoy, gráfica de 24 h y control. Si el consumidor tiene una acción al tocar, manda esa; usa la acción «focus» en YAML para consumidores sueltos.","l.moments":"Momentos","h.moments":"Pulso cuando arranca un consumidor y distintivo «100 % solar» o «Exportando» en la cabecera. Desactivado en rendimiento ligero.","l.pulse_threshold":"Umbral del pulso (W)","h.pulse_threshold":"Un consumidor emite un pulso al superar esta potencia.","l.confetti":"Confeti en un día 100 % solar","h.confetti":"Una ráfaga breve al atardecer, una sola vez, si la casa no tomó nada de la red en todo el día. Nunca con movimiento reducido.","l.display_mode":"Modo de pantalla","h.display_mode":"Ambiente está pensado para tablets de pared: cifras grandes, sin bordes, atenuado de noche y desplazado uno o dos píxeles cada dos minutos.","l.style":"Estilo","h.style":"Los tres siguen el tema claro u oscuro de Home Assistant.","l.performance_mode":"Modo de rendimiento","h.performance_mode":"Automático empieza con todos los efectos y mide la fluidez con que dibuja el dispositivo: con tirones sostenidos baja a reducido, y a ligero si los tirones siguen. Con movimiento reducido o ahorro de datos pasa directamente a ligero. Reducido tiene la mitad de partículas, solo en los flujos mayores. Ligero no tiene partículas, cifras animadas ni momentos.","l.debug":"Mensajes de depuración","h.debug":"Escribe en la consola del navegador el nivel de rendimiento efectivo, por qué se eligió y el user agent del navegador."}},l={entity:{filter:{domain:"sensor",device_class:"power"}}},c=e=>({entity:{filter:{domain:"sensor",device_class:e}}}),d={entity:{}},h={text:{}},u={boolean:{}},m={ui_action:{}},p=(e,o,t=1)=>({number:{min:e,max:o,step:t,mode:"box"}}),y=(e,o,t=!1)=>({name:e,selector:o,required:t}),f={entity:{filter:{domain:["switch","input_boolean","button","input_button"]}}},_=["sky","sparklines","time_machine"],g=[["auto","","M4 5h14v20H4zM22 5h10v9H22zM22 16h10v9H22zM36 5h8v4h-8zM36 11h8v4h-8z"],["wide","≥ 640 px","M3 9h10v4H3zM3 17h10v4H3zM20 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0M34 4h11v3H34zM34 10h11v3H34zM34 16h11v3H34zM34 22h11v3H34z"],["compact","12 × 6","M9 8h8v4H9zM9 18h8v4H9zM20 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0M31 6h8v3h-8zM31 13h8v3h-8zM31 20h8v3h-8z"],["mini","12 × 3","M6 9h9v5H6zM19 9h9v5h-9zM32 9h9v5h-9zM6 18h36v1.5H6zM6 22h24v1.5H6z"],["tile","4 × 2","M14 9h20v12H14zM18 13h6v4h-6z"]],w=[y("name",h),y("icon",{icon:{}}),y("color",h)],v=[y("tap_action",m),y("hold_action",m)];function b(m,b){var x;if(customElements.get("powerweave-card-editor"))return;const{LitElement:k,html:$,css:S,nothing:M}=m;class A extends k{constructor(){super(),this.o=o=>{const t=this.hass?.locale?.language??this.hass?.language??"en";return(s[t]??s[t.split("-")[0]]??e)[o]??e[o]??""},this.t=e=>this.o("l."+e.name)||e.name,this.i=e=>{let o=this.o("h."+e.name);const t=window.powerweaveLevel;return"performance_mode"===e.name&&t&&(o+=" "+this.o("level_now").replace("{level}",this.o(t.level))),o||void 0},this.l=()=>this.requestUpdate(),this.h=()=>{const e=this.renderRoot.querySelector("textarea").value;try{const s=(e=>{const t=e,i=t?.entities;if(!i||"object"!=typeof i)throw new Error('Not a power-flow-card-plus configuration: "entities" is missing');const a={type:"custom:powerweave-card"};"string"==typeof t.title&&(a.title=t.title);const r=[],n=(e,t,a)=>{const n=i[e];if(!n?.entity)return;const s={type:e,...o(n)};"string"==typeof n.entity?s.entity=n.entity:(n.entity.consumption&&(s[t]=n.entity.consumption),n.entity.production&&(s[a]=n.entity.production)),"battery"===e&&"string"==typeof n.state_of_charge&&(s.soc_entity=n.state_of_charge),r.push(s)};n("solar","entity","entity"),n("grid","import_entity","export_entity"),n("battery","discharge_entity","charge_entity"),r.length&&(a.sources=r);const s=i.home;"string"==typeof s?.entity&&(a.home={entity:s.entity,...o(s)});const l=Array.isArray(i.individual)?[...i.individual]:[];for(const o of["individual1","individual2"])i[o]&&l.push(i[o]);const c=[];for(const h of l){if("string"!=typeof h?.entity)continue;const e={entity:h.entity,...o(h)};"string"==typeof h.secondary_info?.entity&&(e.secondary_entity=h.secondary_info.entity),c.push(e)}c.length&&(a.consumers=c);const d=(e,o)=>{"number"==typeof t[e]&&(a[o]=t[e])};return d("watt_threshold","kilo_threshold"),d("kw_decimals","kilo_decimals"),d("w_decimals","watt_decimals"),d("min_flow_rate","particle_duration_min"),d("max_flow_rate","particle_duration_max"),a})((e=>{const o=e.trim();if(o.startsWith("{"))return JSON.parse(o);const s=[];for(const t of e.split(/\r?\n/)){const e=a(t).trimEnd();e.trim()&&"---"!==e.trim()&&s.push({indent:e.search(/\S/),text:e.trim()})}let l=0;const c=e=>l<s.length&&s[l].indent===e&&i.test(s[l].text),d=e=>{if(c(e)){const o=[];for(;c(e);){const i=s[l],a=i.text.slice(1).trim();if(a)if(t.test(a)&&!/^(["']).*\1$/.test(a)){const t=e+i.text.length-a.length;s[l]={indent:t,text:a},o.push(d(t))}else l++,o.push(n(a));else l++,o.push(l<s.length&&s[l].indent>e?d(s[l].indent):null)}return o}const o={};for(;l<s.length&&s[l].indent===e&&!i.test(s[l].text);){const i=t.exec(s[l].text);if(!i)throw new Error(`Cannot read line: ${s[l].text}`);l++;const a=i[2];a?o[r(i[1])]=n(a):l<s.length&&s[l].indent>e?o[r(i[1])]=d(s[l].indent):o[r(i[1])]=c(e)?d(e):null}if(l<s.length&&s[l].indent>e)throw new Error(`Unexpected indentation: ${s[l].text}`);return o};return s.length?d(s[0].indent):null})(e)),l={...this.u,...s};for(const e of["sources","home","consumers"])e in s||delete l[e];this.m(l),this.p=this.o("import.ok").replace("{0}",String(s.sources?.length??0)).replace("{1}",String(s.consumers?.length??0))}catch(s){this.p=this.o("import.error").replace("{0}",s.message)}},this._="",this.p=""}setConfig(e){this.u=e}connectedCallback(){super.connectedCallback(),window.addEventListener("powerweave-level",this.l)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("powerweave-level",this.l)}v(e,o){return y(e,{select:{mode:"dropdown",options:o.map(e=>({value:e,label:this.o(e)}))}})}m(e){const o={};for(const[t,i]of Object.entries(e))""===i||null==i||Array.isArray(i)&&!i.length||b[t]===i&&!_.includes(t)||(o[t]=i);this.u=o,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:o},bubbles:!0,composed:!0}))}k(e){return this.u?.[e]??[]}$(e,o){this.m({...this.u,[e]:o})}S(e,o,t){const i=[...this.k(e)];t<0||t>=i.length||o===t||(i.splice(t,0,i.splice(o,1)[0]),this._="",this.$(e,i))}M(e,o){if("sources"===e){const e=[this.v("type",["solar","grid","battery","generator"])];return e[0].required=!0,e.push(y("entity",l)),"grid"===o.type&&e.push(y("import_entity",l),y("export_entity",l),y("outage_entity",{entity:{filter:{domain:"binary_sensor"}}})),"battery"===o.type&&e.push(y("discharge_entity",l),y("charge_entity",l),y("soc_entity",c("battery"))),"solar"===o.type&&e.push(y("forecast_entity",l)),[...e,...w,y("invert",u),...v]}if("consumers"===e){const e=this.k("groups").map(e=>({value:e.id,label:e.name??e.id}));return[y("entity",l,!0),...w,y("group",{select:{mode:"dropdown",custom_value:!0,options:e}}),y("secondary_entity",d),y("control_entity",f),y("control_confirm",u),y("threshold",p(0,1e5)),y("solar_first",u),y("invert",u),...v]}return"groups"===e?[y("id",h,!0),...w,y("collapsed",u)]:[y("entity",c("energy"),!0),y("name",h),y("icon",{icon:{}})]}A(e,o,t){return $`<ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${o}
        .computeLabel=${this.t}
        .computeHelper=${this.i}
        @value-changed=${e=>{e.stopPropagation(),t(e.detail.value)}}
      ></ha-form>`}C(e,o){const t=this.k(e),i=(e,o,t)=>$`<button title=${this.o(o)} aria-label=${this.o(o)} @click=${t}>
          <ha-icon icon=${e}></ha-icon>
        </button>`;return $`${t.map((o,a)=>{const r=e+a,n=this.hass?.states[o.entity??""],s=o.name??n?.attributes.friendly_name??o.entity??o.id??(o.type?this.o(o.type):this.o("untitled"));return $`<div
              class="it"
              draggable="true"
              @dragstart=${o=>{this.W={key:e,index:a},o.dataTransfer?.setData("text/plain",r)}}
              @dragover=${o=>{this.W?.key===e&&(o.preventDefault(),o.currentTarget.setAttribute("over",""))}}
              @dragleave=${e=>e.currentTarget.removeAttribute("over")}
              @drop=${o=>{o.preventDefault(),o.currentTarget.removeAttribute("over"),this.W?.key===e&&this.S(e,this.W.index,a),this.W=void 0}}
            >
              <ha-icon class="hdl" icon="mdi:drag" title=${this.o("drag")}></ha-icon>
              <button
                class="ttl"
                aria-expanded=${this._===r}
                @click=${()=>this._=this._===r?"":r}
              >
                ${s}
              </button>
              ${i("mdi:arrow-up","up",()=>this.S(e,a,a-1))}
              ${i("mdi:arrow-down","down",()=>this.S(e,a,a+1))}
              ${i("mdi:content-copy","duplicate",()=>{const i=[...t];i.splice(a+1,0,{...o}),this.$(e,i)})}
              ${i("mdi:delete-outline","delete",()=>{this._="",this.$(e,t.filter((e,o)=>o!==a))})}
            </div>
            ${this._===r?this.A(o,this.M(e,o),o=>{const i=[...t];i[a]=o,this.$(e,i)}):M}`})}
        <button
          class="add"
          @click=${()=>{this._=e+t.length,this.$(e,[...t,o])}}
        >
          + ${this.o("add")}
        </button>`}render(){const e=this.u;if(!e||!this.hass)return M;const o={...b,...e},t=(e,o,t=!1)=>$`<ha-expansion-panel outlined .expanded=${t} .header=${this.o("sec."+e)}>
          ${o}
        </ha-expansion-panel>`,i=t=>this.A(o,t,t=>{const i={...t};for(const a of _)a in e||i[a]!==o[a]||delete i[a];this.m(i)}),a=e.layout??"auto",r="extended"===a?"wide":a;return $`
        ${t("sources",this.C("sources",{type:"solar"}),!0)}
        ${t("home",this.A(e.home??{},[y("entity",l),...w,...v],o=>this.m({...e,home:o})))}
        ${t("consumers",this.C("consumers",{}),!0)}
        ${t("groups",this.C("groups",{id:"group"+(this.k("groups").length+1)}))}
        ${t("layout",$`<p>${this.o("layout.help")}</p>
            <div class="lay" role="radiogroup" aria-label=${this.o("sec.layout")}>
              ${g.map(([o,t,i])=>$`<button
                    role="radio"
                    aria-checked=${r===o}
                    ?on=${r===o}
                    title=${this.o("layout."+o)}
                    @click=${()=>this.m({...e,layout:o})}
                  >
                    <svg viewBox="0 0 48 30" aria-hidden="true"><path d=${i}></path></svg>
                    ${this.o(o)}<small>${t||this.o("layout.any")}</small>
                  </button>`)}
            </div>
            <p>${this.o("layout."+r)}</p>
            ${i([this.v("metric",["home","solar","grid","self_consumption","battery"]),this.v("orientation",["auto","horizontal","vertical"]),y("compact_width",p(200,1200)),y("title",h),y("show_status",u),y("max_visible",p(1,200)),y("min_power",p(0,1e5)),y("show_untracked",u),y("untracked_min_power",p(0,1e5)),y("sort_by_power",u),y("sort_hysteresis",p(0,100)),y("sort_hold",p(0,3600)),y("kilo_threshold",p(0,1e6)),y("watt_decimals",p(0,3)),y("kilo_decimals",p(0,3))])}`)}
        ${t("origin",i([y("origin_tracking",u),this.v("origin_model",["proportional","priority"])]))}
        ${t("sky",i([y("sky",u),y("sun_entity",{entity:{filter:{domain:"sun"}}})]))}
        ${t("money",$`${i([y("price_entity",d),y("export_price_entity",d)])}
            <h4>${this.o("sec.chips")}</h4>
            ${this.C("chips",{})}`)}
        ${t("time",i([y("time_machine",u),y("sparklines",u)]))}
        ${t("focus",i([y("focus",u)]))}
        ${t("moments",i([y("moments",u),y("pulse_threshold",p(0,1e5,50)),y("confetti",u)]))}
        ${t("ambient",i([this.v("display_mode",["normal","ambient"])]))}
        ${t("style",i([this.v("style",["aurora","minimal","blueprint"]),y("flow_min_width",p(.5,20,.5)),y("flow_max_width",p(1,40,.5))]))}
        ${t("performance",i([this.v("performance_mode",["auto","full","reduced","lite"]),y("particles",u),y("particle_duration_min",p(.1,10,.1)),y("particle_duration_max",p(.1,30,.1)),y("particle_reference_power",p(100,1e5,100)),y("update_interval",p(0,1e4,50)),y("smoothing",p(0,2e3,50)),y("debug",u)]))}
        ${t("import",$`<p>${this.o("import.help")}</p>
            <textarea spellcheck="false" aria-label=${this.o("sec.import")}></textarea>
            <button class="add" @click=${this.h}>${this.o("import.button")}</button>
            <p role="status">${this.p}</p>`)}
      `}}(x=A).properties={hass:{attribute:!1},u:{state:!0},_:{state:!0},p:{state:!0}},x.styles=S`
      ha-expansion-panel {
        display: block;
        margin-bottom: 8px;
      }
      .it {
        display: flex;
        align-items: center;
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
      .lay {
        display: flex;
        flex-wrap: wrap;
        margin: 4px -3px 2px;
      }
      .lay button {
        flex: 1;
        min-width: 84px;
        margin: 0 3px 6px;
        padding: 6px 4px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        font-size: 12px;
      }
      .lay button[on] {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      .lay svg {
        display: block;
        width: 60px;
        height: 38px;
        margin: 0 auto 2px;
        fill: currentColor;
        opacity: 0.7;
      }
      .lay small {
        display: block;
        color: var(--secondary-text-color);
      }
      p {
        margin: 6px 0;
        color: var(--secondary-text-color);
      }
    `,customElements.define("powerweave-card-editor",A)}export{b as define};