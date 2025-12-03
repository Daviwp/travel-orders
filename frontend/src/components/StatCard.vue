<template>
  <div
    :class="[
      'rounded-xl p-5 hover:shadow-md transition-shadow border',
      bgClass,
      borderClass,
    ]"
  >
    <div class="flex items-center justify-between">
      <div>
        <p :class="['text-sm font-medium mb-1', textClass]">{{ title }}</p>
        <p :class="['text-3xl font-bold', titleClass]">{{ value }}</p>
      </div>
      <div
        :class="[
          'w-12 h-12 rounded-lg flex items-center justify-center shadow',
          iconBgClass,
        ]"
      >
        <component :is="icon" class="w-7 h-7 text-white" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  icon: {
    type: [Object, Function],
    required: true,
  },
  variant: {
    type: String,
    default: "blue",
    validator: (value) => ["blue", "green", "yellow", "red"].includes(value),
  },
});

const variants = {
  blue: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-600",
    title: "text-blue-900",
    iconBg: "bg-blue-500",
  },
  green: {
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-600",
    title: "text-green-900",
    iconBg: "bg-green-500",
  },
  yellow: {
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    text: "text-yellow-600",
    title: "text-yellow-900",
    iconBg: "bg-yellow-500",
  },
  red: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-600",
    title: "text-red-900",
    iconBg: "bg-red-500",
  },
};

const bgClass = computed(() => variants[props.variant].bg);
const borderClass = computed(() => variants[props.variant].border);
const textClass = computed(() => variants[props.variant].text);
const titleClass = computed(() => variants[props.variant].title);
const iconBgClass = computed(() => variants[props.variant].iconBg);
</script>
