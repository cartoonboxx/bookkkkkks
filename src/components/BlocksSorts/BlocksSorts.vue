<template>
  <div :class="style.wrapper">
    <router-link to="category/news" :class="style.leftBlock">
      <div :class="style.leftBlock">
        <span>Новинка</span>
      </div>
    </router-link>

    <div :class="style.rightColumn">
      <router-link to="category/exclusive" :class="style.topRight">
        <div :class="style.topRight">
          <span>Эксклюзив</span>
        </div>
      </router-link>

      <router-link to="category/hits" :class="style.bottomRight">
        <div :class="style.bottomRight">
          <span>Хит</span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script>
import style from "./BlocksSorts.module.css";

export default {
  name: "BlocksSorts",
  data() {
    return { style };
  },
};
</script>
