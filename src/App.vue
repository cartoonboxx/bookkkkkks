<template>
  <div class="wrapper">
    <div class="container">
      <HeaderComponent />
      <router-view />
      <FooterComponent />
    </div>
  </div>
</template>

<script>
import MainPage from "@/page/MainPage/MainPage.vue";
import HeaderComponent from "@/components/Header/Header.vue";
import FooterComponent from "@/components/Footer/Footer.vue";

export default {
  components: {
    FooterComponent,
    HeaderComponent,
    MainPage,
  },
};
</script>

<style scoped>
.wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  width: 100%;
  max-width: 1440px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
