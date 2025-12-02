<template>
  <header :class="style.header">
    <router-link to="/" :class="style.logo">MIUBooks</router-link>

    <form :class="style.searchBlock" @submit.prevent="sendQuery">
      <input type="text" v-model="searchData" placeholder="Найти книгу" />
    </form>

    <nav :class="[style.nav, { [style.open]: isOpen }]">
      <router-link to="/"> Главная </router-link>
      <router-link to="/basket">Корзина</router-link>
      <router-link to="/contacts"> Контакты </router-link>
    </nav>

    <button :class="style.burger" @click="toggleMenu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </header>
</template>

<script>
import style from "./Header.module.css";

export default {
  name: "HeaderComponent",
  data() {
    return {
      isOpen: false,
      style,
      searchData: "",
    };
  },
  methods: {
    sendQuery() {
      if (this.searchData.trim()) {
        this.$router.push({
          name: "search",
          params: { query: this.searchData },
        });
      }
    },

    toggleMenu() {
      this.isOpen = !this.isOpen;
    },
  },
  watch: {
    $route() {
      this.isOpen = false;
    },
  },
};
</script>
