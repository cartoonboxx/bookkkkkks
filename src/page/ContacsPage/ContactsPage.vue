<template>
  <div :class="style.contactsPage">
    <h1>Автор работы</h1>
    <p>Михаил Удалов, ПРИ23/1</p>
  </div>
</template>

<script>
import style from "./ContactsPage.module.css";
export default {
  name: "ContactsPage",
  data() {
    return {
      style,
    };
  },
};
</script>
