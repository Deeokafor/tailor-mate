import { createRouter, createWebHistory } from "vue-router";
import WelcomeScreen from "../views/WelcomeScreen.vue";
import LoginPage from "../views/LoginPage.vue";
import Dashboard from "../views/Dashboard.vue";
import Customers from "../views/Customers.vue";
import CustomerProfile from "../views/CustomerProfile.vue";
import AddCustomer from "../views/AddCustomer.vue";
import Settings from "../views/Settings.vue";
import EditShopDetails from "../views/EditShopDetails.vue";

console.log("Hello");

const routes = [
    {
        path: '/',
        name: 'Welcome',
        component: WelcomeScreen
    },
    {
        path: '/login',
        name: 'LoginPage',
        component: LoginPage
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard
    },
    {
        path: '/customers',
        name: 'Customers',
        component: Customers
    },
    {
        path: '/customer-profile',
        name: 'CustomerProfile',
        component: CustomerProfile
    },
    {
        path: '/add-customer',
        name: 'AddCustomer',
        component: AddCustomer
    },
    {
        path: '/settings',
        name: 'Settings',
        component: Settings
    },
    {
        path: '/edit-shop-details',
        name: 'EditShopDetails',
        component: EditShopDetails
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
})


export default router;