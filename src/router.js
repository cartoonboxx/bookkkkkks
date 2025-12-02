import { createRouter, createWebHistory } from "vue-router";

import CardList from "@/components/CardList/CardList.vue";
import DetailPage from "@/page/DetailPage/DetailPage.vue";
import MainPage from "@/page/MainPage/MainPage.vue";
import CategoryPage from "@/page/CategoryPage/CategoryPage.vue";
import BasketPage from "@/page/BasketPage/BasketPage.vue";
import SearchPage from "@/page/SearchPage/SearchPage.vue";
import ContactsPage from "@/page/ContacsPage/ContactsPage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: MainPage,
  },

  {
    path: "/books",
    name: "Books",
    component: CardList,
  },

  {
    path: "/books/:id",
    name: "BookPage",
    component: DetailPage,
    props: true,
  },

  {
    path: "/category/:type",
    name: "CategoryPage",
    component: CategoryPage,
    props: true,
  },

  {
    path: "/basket",
    name: "BasketPage",
    component: BasketPage,
  },

  {
    path: "/search/:query",
    name: "search",
    component: SearchPage,
    props: true,
  },

  {
    path: "/contacts",
    name: "ContactPage",
    component: ContactsPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
