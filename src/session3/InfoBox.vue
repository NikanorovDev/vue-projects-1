<template>
  <section class="info-box">
    <header class="box-header">
      <slot name="header">Информация</slot>
    </header>
    <div class="box-body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="box-footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.info-box {
  border: 2px solid #e67e22;
  border-radius: 10px;
  margin-bottom: 16px;
  overflow: hidden;
  background: #fef5e7;
}
.box-header {
  padding: 12px 16px;
  background: #e67e22;
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
}
.box-body {
  padding: 16px;
  color: #2c3e50;
}
.box-footer {
  padding: 10px 16px;
  border-top: 1px solid #e67e22;
  background: #fdebd0;
  color: #7d6608;
  font-size: 0.9rem;
  font-style: italic;
}
</style>
