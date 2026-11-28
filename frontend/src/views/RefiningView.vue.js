import { computed, ref, watch } from 'vue';
import { minerals } from '../data/minerals';
import refiningData from '../data/refining-yields.json';
import { getMineralSellPrices } from '../services/uex';
import { currentLocale, translate } from '../services/i18n';
const selectedMineral = ref('Quantanium');
const prices = ref([]);
const pricesLoading = ref(false);
const stations = computed(() => {
    const records = refiningData.stations;
    return Object.entries(records).map(([code, station]) => ({ code, name: station.name, bonus: station.yields[selectedMineral.value] ?? 0 })).sort((a, b) => b.bonus - a.bonus);
});
const selected = computed(() => minerals.find((mineral) => mineral.name === selectedMineral.value));
const bestPrice = computed(() => prices.value.length ? Math.max(...prices.value.map((price) => price.price_sell)) : 0);
const averagePrice = computed(() => prices.value.length ? Math.round(prices.value.reduce((total, price) => total + price.price_sell, 0) / prices.value.length) : 0);
async function loadPrices() {
    pricesLoading.value = true;
    prices.value = await getMineralSellPrices(selectedMineral.value);
    pricesLoading.value = false;
}
watch(selectedMineral, loadPrices, { immediate: true });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "page refining-page" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-heading" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "eyebrow" },
});
(__VLS_ctx.translate('optimization'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
(__VLS_ctx.translate('refining'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
(__VLS_ctx.translate('refiningDesc'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.select, __VLS_intrinsicElements.select)({
    value: (__VLS_ctx.selectedMineral),
    ...{ class: "search-input refining-select" },
});
for (const [mineral] of __VLS_getVForSourceType((__VLS_ctx.minerals))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
        key: (mineral.name),
        value: (mineral.name),
    });
    (mineral.name);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "refining-summary" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "ore-symbol" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
(__VLS_ctx.selected?.name);
__VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
(__VLS_ctx.translate('method'));
(__VLS_ctx.selected?.['Mining Method']);
(__VLS_ctx.stations.length);
(__VLS_ctx.translate('stationsReferenced'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "price-summary" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
(__VLS_ctx.translate('averagePrice'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
(__VLS_ctx.pricesLoading ? __VLS_ctx.translate('loading') : __VLS_ctx.averagePrice ? `${__VLS_ctx.averagePrice.toLocaleString(__VLS_ctx.currentLocale === 'fr' ? 'fr-FR' : 'en-US')} aUEC/SCU` : __VLS_ctx.translate('unavailable'));
if (__VLS_ctx.bestPrice) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
    (__VLS_ctx.translate('bestPrice'));
    (__VLS_ctx.bestPrice.toLocaleString(__VLS_ctx.currentLocale === 'fr' ? 'fr-FR' : 'en-US'));
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "refining-table" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "refining-row refining-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('station'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('systems'));
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.translate('bonus'));
for (const [station] of __VLS_getVForSourceType((__VLS_ctx.stations))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        key: (station.code),
        ...{ class: "refining-row" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (station.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (station.code);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.b, __VLS_intrinsicElements.b)({
        ...{ class: ({ negative: station.bonus < 0 }) },
    });
    (station.bonus > 0 ? '+' : '');
    (station.bonus);
}
/** @type {__VLS_StyleScopedClasses['page']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-page']} */ ;
/** @type {__VLS_StyleScopedClasses['page-heading']} */ ;
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['search-input']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-select']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-summary']} */ ;
/** @type {__VLS_StyleScopedClasses['ore-symbol']} */ ;
/** @type {__VLS_StyleScopedClasses['price-summary']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-table']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-row']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-head']} */ ;
/** @type {__VLS_StyleScopedClasses['refining-row']} */ ;
/** @type {__VLS_StyleScopedClasses['negative']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            minerals: minerals,
            currentLocale: currentLocale,
            translate: translate,
            selectedMineral: selectedMineral,
            pricesLoading: pricesLoading,
            stations: stations,
            selected: selected,
            bestPrice: bestPrice,
            averagePrice: averagePrice,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
