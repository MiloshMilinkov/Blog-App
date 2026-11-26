/*
 * Blog App
 * Copyright (c) 2025-2026 Miloš Milinkov. All rights reserved.
 * Proprietary and confidential. Use, copying, modification or distribution
 * without written permission is prohibited. See the LICENSE file.
 */
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router.js';
import ToastPlugin from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-bootstrap.css';

const app = createApp(App);
app.use(router);
app.use(ToastPlugin);
app.mount('#app');
