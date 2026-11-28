import { computed, ref } from 'vue';
import { minerals, miningMethods } from '../data/minerals';
import { translate } from '../services/i18n';
const search = ref('');
const system = ref('Tous');
const method = ref('Tous');
const systems = computed(() => ['Tous', ...Array.from(new Set(minerals.flatMap((mineral) => Object.keys(mineral.zones ?? {})))).sort()]);
const locations = computed(() => {
    const grouped = new Map();
    for (const mineral of minerals) {
        if (method.value !== 'Tous' && mineral['Mining Method'] !== method.value)
            continue;
        for (const [zoneSystem, zone] of Object.entries(mineral.zones ?? {})) {
            if (system.value !== 'Tous' && zoneSystem !== system.value)
                continue;
            for (const [type, names] of [[translate('asteroid'), zone.asteroides], [translate('planet'), zone.planettes]]) {
                for (const name of names) {
                    const key = `${zoneSystem}|${type}|${name}`;
                    const entry = grouped.get(key) ?? { system: zoneSystem, name, type, minerals: [], methods: [] };
                    if (!entry.minerals.includes(mineral.name))
                        entry.minerals.push(mineral.name);
                    if (!entry.methods.includes(mineral['Mining Method']))
                        entry.methods.push(mineral['Mining Method']);
                    grouped.set(key, entry);
                }
            }
        }
    }
    const term = search.value.toLowerCase().trim();
    return [...grouped.values()].filter((location) => !term || `${location.name} ${location.system} ${location.minerals.join(' ')}`.toLowerCase().includes(term)).sort((a, b) => a.name.localeCompare(b.name));
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "page locations-page" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-heading" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "eyebrow" },
});
(__VLS_ctx.translate('exploration'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
(__VLS_ctx.translate('locations'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
(__VLS_ctx.locations.length);
(__VLS_ctx.translate('knownZones'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    ...{ class: "search-input" },
    placeholder: (__VLS_ctx.translate('searchZone')),
});
(__VLS_ctx.search);
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "location-toolbar" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.select, __VLS_intrinsicElements.select)({
    value: (__VLS_ctx.system),
});
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.systems))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
        key: (item),
        value: (item),
    });
    (item === 'Tous' ? __VLS_ctx.translate('allSystems') : item);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "location-methods" },
});
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.miningMethods))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.method = item;
            } },
        key: (item),
        ...{ class: ({ active: __VLS_ctx.method === item }) },
    });
    (item);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "location-grid" },
});
for (const [location] of __VLS_getVForSourceType((__VLS_ctx.locations))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({
        key: (`${location.system}-${location.type}-${location.name}`),
        ...{ class: "location-card" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "location-card-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "location-type" },
    });
    (location.type);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "location-system" },
    });
    (location.system);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    (location.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "location-minerals" },
    });
    for (const [ore] of __VLS_getVForSourceType((location.minerals))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            key: (ore),
        });
        (ore);
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "location-card-foot" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (location.minerals.length);
    (__VLS_ctx.translate('minerals'));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (location.methods.join(' · '));
}
if (__VLS_ctx.locations.length === 0) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "empty-state compact" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    (__VLS_ctx.translate('noLocation'));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.translate('tryLocation'));
}
/** @type {__VLS_StyleScopedClasses['page']} */ ;
/** @type {__VLS_StyleScopedClasses['locations-page']} */ ;
/** @type {__VLS_StyleScopedClasses['page-heading']} */ ;
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['search-input']} */ ;
/** @type {__VLS_StyleScopedClasses['location-toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['location-methods']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['location-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['location-card']} */ ;
/** @type {__VLS_StyleScopedClasses['location-card-head']} */ ;
/** @type {__VLS_StyleScopedClasses['location-type']} */ ;
/** @type {__VLS_StyleScopedClasses['location-system']} */ ;
/** @type {__VLS_StyleScopedClasses['location-minerals']} */ ;
/** @type {__VLS_StyleScopedClasses['location-card-foot']} */ ;
/** @type {__VLS_StyleScopedClasses['empty-state']} */ ;
/** @type {__VLS_StyleScopedClasses['compact']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            miningMethods: miningMethods,
            translate: translate,
            search: search,
            system: system,
            method: method,
            systems: systems,
            locations: locations,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
