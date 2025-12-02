<template>
  <div>
    <CardList :books="filteredBooks" />
  </div>
</template>

<script>
import facets from "/facets.json";
import CardList from "@/components/CardList/CardList.vue";

export default {
  name: "CategoryPage",
  components: { CardList },

  props: {
    type: {
      type: String,
      required: true,
    },
  },

  data() {
    return {
      allBooks: facets.payload.data,
    };
  },

  computed: {
    filteredBooks() {
      return this.allBooks.filter((b) => {
        if (this.type === "hits" && b.labels.is_sales_hit) {
          return true;
        }
        if (this.type === "news" && b.labels.is_new) {
          return true;
        }
        if (this.type === "exclusive" && b.labels.is_litres_exclusive) {
          return true;
        }
        if (this.type === "bestseller" && b.labels.is_bestseller) {
          return true;
        }
      });
    },
  },
};
</script>
