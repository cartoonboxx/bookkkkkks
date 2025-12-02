<template>
  <CardList :books="books" />
</template>

<script lang="ts">
import facets from "../../../facets.json";
import CardList from "@/components/CardList/CardList.vue";

export default {
  name: "SearchPage",
  components: { CardList },
  props: {
    query: String,
  },
  data() {
    return {
      allBooks: facets.payload.data,
      books: [],
    };
  },
  mounted() {
    this.books = this.filteredBooks();
  },
  methods: {
    filteredBooks() {
      return this.allBooks.filter((b) => {
        if (b.title.toLowerCase().includes(this.query)) {
          return true;
        }
      });
    },
  },
  watch: {
    $route() {
      this.books = this.filteredBooks();
    },
  },
};
</script>
