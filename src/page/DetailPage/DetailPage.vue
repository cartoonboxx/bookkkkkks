<template>
  <div :class="style.bookPage" v-if="book">
    <div :class="style.leftColumn">
      <img
        :src="'https://cdn.litres.ru' + book.cover_url"
        :alt="book.title"
        :class="style.cover"
      />

      <div :class="style.infoBlock">
        <p :class="style.label">Авторы:</p>
        <div>
          <p v-for="p in authors" :key="p.id" :class="style.value">
            {{ p.full_name }}
          </p>
        </div>

        <p :class="style.label">Чтец:</p>
        <p :class="style.value">
          {{ readerName }}
        </p>

        <p :class="style.label">Возраст:</p>
        <p :class="style.value">{{ book.min_age }}+</p>

        <p :class="style.label">Язык:</p>
        <p :class="style.value">{{ book.language_code.toUpperCase() }}</p>

        <p :class="style.label">Дата написания:</p>
        <p :class="style.value">{{ formatDate(book.date_written_at) }}</p>

        <p :class="style.label">ID файла:</p>
        <p :class="style.value">{{ book.release_file_id }}</p>
      </div>
    </div>

    <div :class="style.rightColumn">
      <h1 :class="style.title">
        {{ book.title }}
      </h1>

      <p :class="style.subtitleText">
        {{ book.subtitle || "Аудиокнига" }}
      </p>
      <div :class="style.buyBlock">
        <div :class="style.price">{{ book.prices.final_price }} ₽</div>

        <button :class="style.buyButton" @click="addToCart">В корзину</button>
      </div>
      <div :class="style.tags">
        <span v-if="book.labels.is_new" :class="style.tagNew">НОВИНКА</span>
        <span v-if="book.labels.is_litres_exclusive" :class="style.tagExclusive"
          >ЭКСКЛЮЗИВ</span
        >
        <span v-if="book.labels.is_sales_hit" :class="style.tagHit">ХИТ</span>
      </div>
      <div :class="style.ratingBlock">
        <h2 :class="style.subtitle">Рейтинг</h2>
        <p :class="style.ratingValue">
          {{ book.rating.rated_avg || "0.0" }} ★
          <span :class="style.ratingCount">
            ({{ book.rating.rated_total_count }} оценок)
          </span>
        </p>
      </div>
      <div :class="style.aboutBlock">
        <h2 :class="style.subtitle">Описание</h2>
        <p :class="style.text">
          Аудиокнига «{{ book.title }}». Читают: {{ readerName }}. Написано
          {{ formatDate(book.date_written_at) }}. Общий объём:
          {{ book.symbols_count }} символов.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import facets from "../../../facets.json";
import style from "./DetailPage.module.css";

export default defineComponent({
  name: "BookPage",
  props: ["id"],

  data() {
    return {
      style,
      book: null,
    };
  },
  computed: {
    authors() {
      if (!this.book) return [];
      return this.book.persons.filter((p) => p.role === "author");
    },

    readerName() {
      if (!this.book) return "";
      const reader = this.book.persons.find((p) => p.role === "reader");
      return reader ? reader.full_name : "Не указан";
    },
  },

  mounted() {
    window.scrollTo(0, 0);
    const all = facets.payload.data;
    this.book = all.find((b) => String(b.id) === String(this.id));
    console.log(this.book);
  },

  methods: {
    addToCart() {
      const items = JSON.parse(localStorage.getItem("basket"));
      console.log("items", items);
      if (items == null) {
        localStorage.setItem("basket", "[]");
        this.addToCart();
      }

      items.push(this.book);
      localStorage.setItem("basket", JSON.stringify(items));
    },
    formatDate(dateStr) {
      const d = new Date(dateStr);
      return d.toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
  },
});
</script>
