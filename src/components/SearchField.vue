<script setup>
import { ref, computed, watch } from 'vue'
import SearchIcon from '@/assets/svg/searchIcon.vue'
import ButtonCancel from '@/assets/svg/ButtonCancel.vue'

const props = defineProps({
  title: String,
  placeholder: String,
})
const searchInput = defineModel()
const isActive = ref(false)

const showClearButton = computed(() => {
  return searchInput.value.length > 0 ? true : false
})
</script>

<template>
  <div class="search-box">
    <h1 class="search-title">{{ title }}</h1>
    <span class="searchInput" :class="{ searchInputActive: isActive }">
      <SearchIcon />
      <input
        @focus="isActive = true"
        @focusout="isActive = false"
        class="searchField"
        type="text"
        v-model="searchInput"
        :placeholder="placeholder"
      />
      <button class="button-cancel" v-if="showClearButton" @click="searchInput = ''">
        <ButtonCancel />
      </button>
    </span>
  </div>
</template>

<style scoped>
.search-title {
  font-size: 22px;
  font-weight: 500;
}
.searchInput {
  display: flex;
  align-items: center;
  border: none;
  border-bottom: 1px solid #bfc9e0;
  width: 567px;
}
.searchInputActive {
  border-bottom-color: #0066ff;
}
.searchField {
  border: none;
  font-size: 15px;
  padding-block: 15px;
  width: 100%;
  margin-left: 12px;
}
.searchField:focus {
  outline-width: 0;
}
.searchInput:enabled {
  border-bottom-color: #0066ff;
}
.button-cancel {
  border: none;
  display: flex;
  background-color: transparent;
  cursor: pointer;
  align-items: center;
}
</style>
