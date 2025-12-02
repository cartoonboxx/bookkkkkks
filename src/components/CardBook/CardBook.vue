<template>
  <div :class="style.card">
    <div
      :class="style.img"
      :style="{
        backgroundImage: 'url(https://cdn.litres.ru' + book.cover_url + ')',
      }"
    />
    <h3 :class="style.title">{{ book.title }}</h3>
    <p :class="style.author">{{ book.persons[0].full_name }}</p>

    <div :class="style.ratingRow">
      <div :class="style.rating">
        <span :class="style.star">★</span>
        <span :class="style.score">{{ book.rating.rated_avg }}</span>
        <span :class="style.countUsers"
          >({{ book.rating.rated_total_count }} оценок)</span
        >
      </div>
    </div>
  </div>
</template>

<script>
import style from "./CardBook.module.css";

export default {
  name: "CardBook",
  props: {
    book: Object,
  },
  data() {
    return {
      style,
    };
  },
};
</script>

<style module src="./CardBook.module.css"></style>
