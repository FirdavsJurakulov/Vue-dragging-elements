<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import CategoryHeader from './components/CategoryHeader.vue'
import SearchField from './components/SearchField.vue'
import draggable from 'vuedraggable'
import { importedData } from './data'

const drag = ref(true)
const searchInput = ref('')
const data = reactive(importedData)

const resultQuery = computed(() => {
  if (searchInput.value.length > 0) {
    const childElements = data.categoryElements.flatMap((obj) => obj.childElements)
    const searchQuery = searchInput.value

    const categorySearch = data.categoryElements.filter((item) => {
      return item.title.toLowerCase().includes(searchQuery.toLowerCase())
    })
    const elementSearch = data.nonCategoryElements.filter((item) => {
      return item.title.toLowerCase().includes(searchQuery.toLowerCase())
    })
    const childElementsSearch = childElements.filter((item) => {
      return item.title.toLowerCase().includes(searchQuery.toLowerCase())
    })

    const searchResults = [...categorySearch, ...elementSearch, ...childElementsSearch]
    return searchResults
  }
})
</script>

<template>
  <SearchField title="Документы" placeholder="Поиск" v-model="searchInput" />
  <br />
  <div v-if="searchInput.length > 0">
    <CategoryHeader
      v-for="result in resultQuery"
      :key="result.id"
      :title="result.title"
      :isRequired="result.isRequired"
      :description="result.description"
      :isCategory="result.hasOwnProperty('childElements')"
    />
  </div>
  <div v-else>
    <div id="container">
      <draggable
        :list="data.categoryElements"
        group="categories"
        @start="drag = true"
        @end="drag = false"
        item-key="id"
      >
        <template #item="{ element }">
          <CategoryHeader
            :isCategory="true"
            :isRequired="element.isRequired"
            :key="element.id"
            :title="element.title"
            :description="element.description"
            v-model="element.childElements"
          />
        </template>
      </draggable>

      <draggable
        v-model="data.nonCategoryElements"
        group="nonCategory"
        @start="drag = true"
        @end="drag = false"
        item-key="id"
      >
        <template #item="{ element }">
          <CategoryHeader
            :isCategory="false"
            :isRequired="element.isRequired"
            :key="element.id"
            :title="element.title"
            :description="element.description"
          />
        </template>
      </draggable>
    </div>
  </div>
</template>

<style scoped>
#container {
  display: flex;
  flex-direction: column;
  background-color: none;
  row-gap: 10px;
}
</style>
