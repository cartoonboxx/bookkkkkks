<template>
  <BlocksSorts />
  <CardList :books="books"></CardList>
</template>

<script>
import Header from "@/components/Header/Header.vue";
import CardList from "@/components/CardList/CardList.vue";
import BlocksSorts from "@/components/BlocksSorts/BlocksSorts.vue";
import facets from "../../../facets.json";

export default {
  name: "MainPage",
  components: { BlocksSorts, Header, CardList },
  data() {
    return {
      books: [],
    };
  },
  mounted() {
    this.getDataBooks();
  },
  methods: {
    getDataBooks() {
      this.books = facets.payload.data;
    },
  },
};
</script>
