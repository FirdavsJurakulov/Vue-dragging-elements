<script setup>
import draggable from 'vuedraggable'
import ButtonChevron from '@/assets/svg/ButtonChevron.vue'
import ButtonEdit from '@/assets/svg/ButtonEdit.vue'
import ButtonDelete from '@/assets/svg/ButtonDelete.vue'
import ButtonDrag from '@/assets/svg/ButtonDrag.vue'
import { ref } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  isCategory: Boolean,
  isRequired: Boolean,
})

const model = defineModel()
const open = ref(true)
</script>

<template>
  <div>
    <div v-if="isCategory">
      <div class="container-category">
        <div class="left-side">
          <button
            class="spoiler-button"
            :class="{ spoilerButtonClosed: open }"
            v-if="isCategory"
            @click="open = !open"
          >
            <ButtonChevron />
          </button>
          <h1 class="header-text-category">{{ props.title }}</h1>
          <p class="description-text-category">{{ props.description }}</p>
        </div>
        <div class="right-side">
          <button class="action-button"><ButtonEdit /></button>
          <button class="action-button"><ButtonDelete /></button>
          <button class="action-button"><ButtonDrag /></button>
        </div>
      </div>
    </div>
    <div v-else>
      <div class="container">
        <div class="left-side">
          <h1 class="header-text">{{ props.title }}</h1>
          <p v-if="isRequired" class="required-text">Обязательный</p>
          <p class="description-text">{{ props.description }}</p>
        </div>
        <div class="right-side">
          <button class="action-button"><ButtonEdit /></button>
          <button class="action-button"><ButtonDelete /></button>
          <button class="action-button"><ButtonDrag /></button>
        </div>
      </div>
    </div>
    <div v-show="open">
      <draggable
        :list="model"
        group="nonCategory"
        @start="drag = true"
        @end="drag = false"
        item-key="id"
      >
        <template #item="{ element }">
          <div class="element-container">
            <CategoryHeader
              :isCategory="false"
              :isRequired="element.isRequired"
              :key="element.id"
              :title="element.title"
              :description="element.description"
            />
          </div>
        </template>
      </draggable>
    </div>
  </div>
</template>

<style scoped>
.container-category {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  border: 1px solid #d3d8df;
}
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  border: 1px solid #d3d8df;
}
.header-text-category {
  font-size: 15px;
  font-weight: 500;
}
.header-text {
  font-size: 13px;
  font-weight: 400;
}
.spoiler-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: transparent;
  border: 1px solid #d3d8df;
  cursor: pointer;
  transform: rotate(180deg);
}
.spoilerButtonClosed {
  transform: rotate(0deg);
}
.left-side,
.right-side {
  display: flex;
  justify-content: space-between;
  column-gap: 10px;
  align-items: center;
}
.required-text {
  font-size: 11px;
  color: #ff238d;
}
.description-text-category {
  font-size: 11px;
  color: #8e9cbb;
}
.description-text {
  font-size: 11px;
  color: #8e9cbb;
}
.action-button {
  border: none;
  background: none;
  cursor: pointer;
}
.element-container {
  margin-left: 16px;
}
</style>
