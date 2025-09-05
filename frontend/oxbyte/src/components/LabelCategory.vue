<template>
  <div class="flex justify-start items-center gap-3 label-category">
    <div class="icon">
      <span 
        class="w-9 h-9 rounded-full  flex items-center justify-center mr-3 text-white text-md font-bold"
        :class="bgColorClass"
      >
        {{ number }}
      </span>
    </div>
    <div class="label-name">
      <h2 
        class="text-gray-800 dark:text-white  text-center"
        :class="textColorClass"
      >
        {{ title }}
      </h2>
    </div>
  </div>
</template>

<style scoped>
  .label-category {
    margin-top: 10px;
    margin-bottom: 10px;
  }
</style>

<script>
export default {
  name: 'LabelCategory',
  props: {
    number: {
      type: [String, Number],
      required: true
    },
    title: {
      type: String,
      required: true
    },
    variant: {
      type: String,
      default: 'purple',
      validator: (value) => ['purple', 'indigo', 'blue', 'green', 'red', 'yellow'].includes(value)
    }
  },
  computed: {
    bgColorClass() {
      const colorMap = {
        purple: 'bg-purple-600',
        indigo: 'bg-indigo-600',
        blue: 'bg-blue-600',
        green: 'bg-green-600',
        red: 'bg-red-600',
        yellow: 'bg-yellow-600'
      }
      return colorMap[this.variant] || 'bg-green-600'
    },
    textColorClass() {
      const colorMap = {
        purple: 'text-purple-600',
        indigo: 'text-indigo-600',
        blue: 'text-blue-600',
        green: 'text-green-600',
        red: 'text-red-600',
        yellow: 'text-yellow-600'
      }
      return colorMap[this.variant] || 'text-green-600'
    }
  }
}
</script>
