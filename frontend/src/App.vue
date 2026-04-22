<script setup>
import NavBar from "./components/NavBar.vue";
</script>

<template>
  <div>
    <nav>
      <NavBar />
    </nav>
    <router-view />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
</style>
