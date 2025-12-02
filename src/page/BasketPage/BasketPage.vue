<template>
  <div :class="style.basketPage">
    <h1 :class="style.title" v-if="!showThanks">Корзина</h1>

    <div v-if="items.length === 0 && !showThanks" :class="style.empty">
      <p>Ваша корзина пуста</p>
    </div>

    <div v-else :class="style.content">
      <div :class="style.itemsList">
        <div v-for="item in items" :key="item.id" :class="style.item">
          <img
            :src="'https://cdn.litres.ru' + item.cover_url"
            :class="style.cover"
          />

          <div :class="style.info">
            <h3 :class="style.itemTitle">{{ item.title }}</h3>
            <p :class="style.author">{{ item.author }}</p>
            <p :class="style.price">{{ item.prices.final_price }} ₽</p>
            <button :class="style.removeBtn" @click="remove(item.id)">
              Удалить
            </button>
          </div>
        </div>
      </div>

      <div :class="style.summary">
        <h2>Итого</h2>
        <p :class="style.total">{{ total }} ₽</p>
        <button :class="style.checkoutBtn" @click="visibleModal = true">
          Оформить заказ
        </button>
      </div>
    </div>

    <ModalForm
      :visible="visibleModal"
      @submit="handleSubmit"
      @close="visibleModal = false"
    />

    <!-- Сообщение благодарности -->
    <div v-if="showThanks" :class="style.thanksMessage">
      Спасибо, что оставили заявку, мы обязательно с вами свяжемся
    </div>
  </div>
</template>

<script>
import style from "./BasketPage.module.css";
import ModalForm from "@/components/ModalForm/ModalForm.vue";

export default {
  name: "BasketPage",
  components: { ModalForm },

  data() {
    return {
      style,
      items: [],
      visibleModal: false,
      showThanks: false,
    };
  },

  mounted() {
    this.items = this.getItemsFromLocalStorage();
  },

  computed: {
    total() {
      return this.items.reduce((acc, item) => acc + item.prices.final_price, 0);
    },
  },

  methods: {
    handleSubmit() {
      this.visibleModal = false;
      this.showThanks = true;

      localStorage.setItem("basket", "[]");

      setTimeout(() => {
        this.showThanks = false;
        this.$router.push("/");
      }, 3000);
    },

    getItemsFromLocalStorage() {
      const items = JSON.parse(localStorage.getItem("basket"));
      return items ?? [];
    },

    removeFromLocalStorage(id) {
      const items = JSON.parse(localStorage.getItem("basket"));
      const updated = items.filter((item) => item.id !== id);
      localStorage.setItem("basket", JSON.stringify(updated));
    },

    remove(id) {
      this.items = this.items.filter((b) => b.id !== id);
      this.removeFromLocalStorage(id);
    },
  },
};
</script>
