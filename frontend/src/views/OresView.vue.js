import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { minerals } from '../data/minerals';
import { translate } from '../services/i18n';
const selectedMineral = ref(minerals[0]);
const filters = reactive({ search: '', radar: '', location: '', methods: ['Ship', 'Hand'], systems: ['Stanton', 'Pyro', 'Nyx'], locationTypes: ['asteroides', 'planettes'], refining: ['required', 'not-required'], rarities: ['Legendary', 'Epic', 'Rare', 'Uncommon', 'Common'], sortBy: 'rarity', descending: true });
const rarityOptions = ['Legendary', 'Epic', 'Rare', 'Uncommon', 'Common'];
const detailElement = ref(null);
const detailHeight = ref(0);
let detailObserver;
const filteredMinerals = computed(() => {
    const result = minerals.filter((mineral) => {
        const text = filters.search.toLowerCase();
        const matchesSearch = !text || mineral.name.toLowerCase().includes(text);
        const matchesRadar = !filters.radar || Object.values(mineral.Radar ?? {}).some((value) => value.toLowerCase().includes(filters.radar.toLowerCase()));
        const matchesLocation = !filters.location || Object.entries(mineral.zones ?? {}).some(([zoneSystem, zone]) => zoneSystem.toLowerCase().includes(filters.location.toLowerCase()) || [...zone.asteroides, ...zone.planettes].some((name) => name.toLowerCase().includes(filters.location.toLowerCase())));
        const matchesMethod = filters.methods.length === 0 || filters.methods.includes(mineral['Mining Method']);
        const matchesSystem = filters.systems.length === 0 || filters.systems.some((item) => { const zone = mineral.zones?.[item]; return zone && (zone.asteroides.length || zone.planettes.length); });
        const matchesLocationType = filters.locationTypes.length === 0 || filters.locationTypes.some((type) => Object.values(mineral.zones ?? {}).some((zone) => zone[type].length));
        const rarity = mineral.Raryty?.EN ?? '';
        const matchesRarity = filters.rarities.length === 0 || filters.rarities.length === rarityOptions.length || filters.rarities.includes(rarity);
        const matchesRefining = filters.refining.length === 0 || (filters.refining.includes('required') && mineral['needed refining']) || (filters.refining.includes('not-required') && !mineral['needed refining']);
        return matchesSearch && matchesRadar && matchesLocation && matchesMethod && matchesSystem && matchesLocationType && matchesRarity && matchesRefining;
    });
    const rarityOrder = { Legendary: 5, Epic: 4, Rare: 3, Uncommon: 2, Common: 1 };
    return result.sort((a, b) => { const comparison = filters.sortBy === 'rarity' ? (rarityOrder[a.Raryty?.EN ?? ''] ?? 0) - (rarityOrder[b.Raryty?.EN ?? ''] ?? 0) : a.name.localeCompare(b.name); return filters.descending ? -comparison : comparison; });
});
function toggleFilter(group, value) {
    const values = filters[group];
    const index = values.indexOf(value);
    index >= 0 ? values.splice(index, 1) : values.push(value);
}
function locations(mineral) {
    return Object.entries(mineral.zones ?? {}).flatMap(([system, zone]) => [
        ...zone.asteroides.map((name) => ({ system, name, type: translate('asteroid') })),
        ...zone.planettes.map((name) => ({ system, name, type: translate('planet') })),
    ]);
}
function updateDetailHeight() {
    detailHeight.value = detailElement.value?.offsetHeight ?? 0;
}
watch(selectedMineral, async () => {
    await nextTick();
    updateDetailHeight();
});
onMounted(() => {
    if (detailElement.value) {
        detailObserver = new ResizeObserver(updateDetailHeight);
        detailObserver.observe(detailElement.value);
    }
    updateDetailHeight();
});
onBeforeUnmount(() => detailObserver?.disconnect());
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "page ores-page" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-heading" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "eyebrow" },
});
(__VLS_ctx.translate('reference'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
(__VLS_ctx.translate('ores'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
(__VLS_ctx.minerals.length);
(__VLS_ctx.translate('oresCount'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    name: "search",
    ...{ class: "search-input" },
    placeholder: (__VLS_ctx.translate('searchOre')),
});
(__VLS_ctx.filters.search);
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "ore-filter-panel" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    name: "radar",
    placeholder: (__VLS_ctx.translate('radarSignature')),
});
(__VLS_ctx.filters.radar);
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    name: "location",
    placeholder: (__VLS_ctx.translate('searchLocation')),
});
(__VLS_ctx.filters.location);
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "filter-group" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('mining'));
for (const [item] of __VLS_getVForSourceType((['Ship', 'Hand']))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.toggleFilter('methods', item);
            } },
        key: (item),
        ...{ class: ({ active: __VLS_ctx.filters.methods.includes(item) }) },
    });
    (item);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "filter-group" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('systems'));
for (const [item] of __VLS_getVForSourceType((['Stanton', 'Pyro', 'Nyx']))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.toggleFilter('systems', item);
            } },
        key: (item),
        ...{ class: ({ active: __VLS_ctx.filters.systems.includes(item) }) },
    });
    (item);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "filter-group" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('locationType'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleFilter('locationTypes', 'asteroides');
        } },
    ...{ class: ({ active: __VLS_ctx.filters.locationTypes.includes('asteroides') }) },
});
(__VLS_ctx.translate('asteroids'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleFilter('locationTypes', 'planettes');
        } },
    ...{ class: ({ active: __VLS_ctx.filters.locationTypes.includes('planettes') }) },
});
(__VLS_ctx.translate('planets'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "filter-group" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('rarity'));
for (const [item] of __VLS_getVForSourceType((__VLS_ctx.rarityOptions))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.toggleFilter('rarities', item);
            } },
        key: (item),
        ...{ class: ({ active: __VLS_ctx.filters.rarities.includes(item) }) },
    });
    (item);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "filter-group" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('refiningLabel'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleFilter('refining', 'required');
        } },
    ...{ class: ({ active: __VLS_ctx.filters.refining.includes('required') }) },
});
(__VLS_ctx.translate('required'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleFilter('refining', 'not-required');
        } },
    ...{ class: ({ active: __VLS_ctx.filters.refining.includes('not-required') }) },
});
(__VLS_ctx.translate('noRefining'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "filter-group" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('sort'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.filters.sortBy = 'rarity';
        } },
    ...{ class: ({ active: __VLS_ctx.filters.sortBy === 'rarity' }) },
});
(__VLS_ctx.translate('rarity'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.filters.sortBy = 'name';
        } },
    ...{ class: ({ active: __VLS_ctx.filters.sortBy === 'name' }) },
});
(__VLS_ctx.translate('name'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.filters.descending = !__VLS_ctx.filters.descending;
        } },
    ...{ class: "direction-button" },
});
(__VLS_ctx.filters.descending ? '↓' : '↑');
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "ore-toolbar" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "result-count" },
});
(__VLS_ctx.filteredMinerals.length);
(__VLS_ctx.filteredMinerals.length > 1 ? __VLS_ctx.translate('results') : __VLS_ctx.translate('result'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "ore-layout" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "ore-list" },
});
for (const [mineral] of __VLS_getVForSourceType((__VLS_ctx.filteredMinerals))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.selectedMineral = mineral;
            } },
        key: (mineral.name),
        ...{ class: "ore-row" },
        ...{ class: ({ selected: __VLS_ctx.selectedMineral.name === mineral.name }) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "ore-symbol" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "ore-name" },
    });
    (mineral.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "ore-method" },
    });
    (mineral['Mining Method']);
}
if (__VLS_ctx.filteredMinerals.length === 0) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "empty-state compact" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    (__VLS_ctx.translate('noOre'));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.translate('tryAnother'));
}
if (__VLS_ctx.selectedMineral) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({
        ref: "detailElement",
        ...{ class: "ore-detail" },
    });
    /** @type {typeof __VLS_ctx.detailElement} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "eyebrow" },
    });
    (__VLS_ctx.translate('resourceSheet'));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    (__VLS_ctx.selectedMineral.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "detail-tags" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.selectedMineral['Mining Method']);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.selectedMineral.Raryty?.FR ?? __VLS_ctx.translate('unknownRarity'));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "detail-block" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({});
    (__VLS_ctx.translate('knownLocations'));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "location-list" },
    });
    for (const [location] of __VLS_getVForSourceType((__VLS_ctx.locations(__VLS_ctx.selectedMineral)))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            key: (location.system + location.name),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.b, __VLS_intrinsicElements.b)({});
        (location.name);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
        (location.system);
        (location.type);
    }
    if (__VLS_ctx.selectedMineral.SellingLocation) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.a, __VLS_intrinsicElements.a)({
            ...{ class: "external-link" },
            href: (__VLS_ctx.selectedMineral.SellingLocation),
            target: "_blank",
            rel: "noreferrer",
        });
        (__VLS_ctx.translate('sellingStations'));
    }
}
/** @type {__VLS_StyleScopedClasses['page']} */ ;
/** @type {__VLS_StyleScopedClasses['ores-page']} */ ;
/** @type {__VLS_StyleScopedClasses['page-heading']} */ ;
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['search-input']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-filter-panel']} */ ;
/** @type {__VLS_StyleScopedClasses['filter-group']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['filter-group']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['filter-group']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['filter-group']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['filter-group']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['filter-group']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['direction-button']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['result-count']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-layout']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-list']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-row']} */ ;
/** @type {__VLS_StyleScopedClasses['selected']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-symbol']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-name']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-method']} */ ;
/** @type {__VLS_StyleScopedClasses['empty-state']} */ ;
/** @type {__VLS_StyleScopedClasses['compact']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-detail']} */ ;
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['detail-tags']} */ ;
/** @type {__VLS_StyleScopedClasses['detail-block']} */ ;
/** @type {__VLS_StyleScopedClasses['location-list']} */ ;
/** @type {__VLS_StyleScopedClasses['external-link']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            minerals: minerals,
            translate: translate,
            selectedMineral: selectedMineral,
            filters: filters,
            rarityOptions: rarityOptions,
            detailElement: detailElement,
            filteredMinerals: filteredMinerals,
            toggleFilter: toggleFilter,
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
