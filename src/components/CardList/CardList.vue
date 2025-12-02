<template>
  <div :class="style.cardList">
    <router-link
      v-for="book in books.slice(0, highEdge)"
      :key="book.id"
      :to="`/books/${book.id}`"
      :class="style.cardLink"
    >
      <CardBook :book="book" />
    </router-link>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import facets from "../../../facets.json";
import CardBook from "@/components/CardBook/CardBook.vue";
import style from "./CardList.module.css";

export default defineComponent({
  name: "CardList",
  components: { CardBook },
  props: {
    books: Array,
  },
  data() {
    return {
      highEdge: 40,
      isLoadingMore: false,
      style,
      facets,
    };
  },

  mounted() {
    window.addEventListener("scroll", this.handlePageScroll);
  },

  methods: {
    handlePageScroll() {
      if (this.isLoadingMore) return;

      const scrollPosition = window.scrollY + window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (scrollPosition >= fullHeight - 200) {
        this.loadMoreBooks();
      }
    },

    loadMoreBooks() {
      if (this.highEdge >= this.books.length) return;

      this.isLoadingMore = true;

      setTimeout(() => {
        this.highEdge += 100;

        this.$nextTick(() => {
          this.isLoadingMore = false;
        });
      }, 100);
    },
  },
});
</script>
