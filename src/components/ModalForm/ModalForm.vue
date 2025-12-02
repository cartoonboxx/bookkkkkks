<template>
  <div v-if="visible" :class="style.overlay" @click="closeByOverlay">
    <div :class="style.modal" @click.stop>
      <button :class="style.closeBtn" @click="closeModal">×</button>

      <h2 :class="style.title">Обратная связь</h2>

      <form :class="style.form" @submit.prevent="submitForm">
        <label :class="style.label">
          Имя:
          <input
            type="text"
            v-model="form.name"
            :class="style.input"
            required
          />
        </label>

        <label :class="style.label">
          Адрес электронной почты:
          <input
            type="email"
            v-model="form.email"
            :class="style.input"
            required
          />
        </label>

        <label :class="style.label">
          Номер телефона:
          <input
            type="tel"
            v-model="form.phone"
            :class="style.input"
            required
          />
        </label>

        <button type="submit" :class="style.submitBtn">Отправить</button>
      </form>
    </div>
  </div>
</template>

<script>
import style from "./ModalForm.module.css";

export default {
  name: "ModalForm",

  props: {
    visible: {
      type: Boolean,
      required: true,
    },
  },

  data() {
    return {
      style,
      form: {
        name: "",
        email: "",
        phone: "",
      },
    };
  },

  methods: {
    closeModal() {
      this.$emit("close");
    },

    closeByOverlay() {
      this.$emit("close");
    },

    submitForm() {
      this.$emit("submit", { ...this.form });

      this.form.name = "";
      this.form.email = "";
      this.form.phone = "";

      this.closeModal();
    },
  },
};
</script>
