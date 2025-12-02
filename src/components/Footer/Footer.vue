<template>
  <footer :class="style.footer">
    <div :class="style.container">
      <!-- Логотип -->
      <router-link to="/" :class="style.logo">MIUBooks</router-link>

      <!-- Навигация -->
      <nav :class="style.nav">
        <router-link to="/">Главная</router-link>
        <router-link to="/basket">Корзина</router-link>
        <router-link to="/contacts">Контакты</router-link>
      </nav>

      <!-- Контакты -->
      <div :class="style.contacts">
        <p>Email: support@miubooks.ru</p>
        <p>Тел: +7 (999) 123-45-67</p>
      </div>
    </div>
  </footer>
</template>

<script>
import style from "./Footer.module.css";

export default {
  name: "FooterComponent",
  data() {
    return {
      style,
    };
  },
};
</script>
