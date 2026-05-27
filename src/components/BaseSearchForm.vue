<template>
  <el-card class="search-card">
    <el-form :inline="inline" :model="formModel">
      <el-form-item
        v-for="field in fields"
        :key="field.prop"
        :label="field.label"
      >
        <el-input
          v-if="field.type === 'input'"
          v-model="formModel[field.prop]"
          :placeholder="field.placeholder"
          clearable
          @keyup.enter="handleSearch"
        />

        <el-select
          v-else-if="field.type === 'select'"
          v-model="formModel[field.prop]"
          :placeholder="field.placeholder"
          clearable
        >
          <el-option
            v-for="option in field.options || []"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>

        <el-date-picker
          v-else-if="field.type === 'date'"
          v-model="formModel[field.prop]"
          :placeholder="field.placeholder"
          type="date"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  fields: {
    type: Array,
    default: () => []
  },
  inline: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'search', 'reset'])

const formModel = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

function handleSearch() {
  emit('search')
}

function handleReset() {
  const nextValue = { ...props.modelValue }

  props.fields.forEach((field) => {
    nextValue[field.prop] = field.defaultValue ?? ''
  })

  emit('update:modelValue', nextValue)
  emit('reset')
}
</script>

