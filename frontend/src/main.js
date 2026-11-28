import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import DashboardView from './views/DashboardView.vue';
import OresView from './views/OresView.vue';
import LocationsView from './views/LocationsView.vue';
import RefiningView from './views/RefiningView.vue';
import './styles/main.scss';
const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', redirect: '/dashboard' },
        { path: '/dashboard', component: DashboardView },
        { path: '/minerais', component: OresView },
        { path: '/localisations', component: LocationsView },
        { path: '/raffinage', component: RefiningView },
    ],
});
createApp(App).use(router).mount('#app');
