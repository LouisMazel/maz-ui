<script lang="ts" setup>
import { MazChevronUp } from '@maz-ui/icons/MazChevronUp'
import { MazCodeBracket } from '@maz-ui/icons/MazCodeBracket'
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  title?: string
  expanded?: boolean
  padding?: boolean
}>(), {
  title: undefined,
  expanded: false,
  padding: true,
})

const showCode = ref(props.expanded)
</script>

<template>
  <MazCard class="component-demo maz:bg-container" block footer-align="start" :class="{ '--no-padding maz:overflow-hidden': !padding }">
    <template v-if="$slots.title || title" #title>
      <h3 class="vp-raw maz:text-lg maz:font-semibold">
        <slot name="title">
          {{ title }}
        </slot>
      </h3>
    </template>
    <template #default>
      <div class="content">
        <div class="vp-raw">
          <slot />
        </div>
        <slot name="content" />
      </div>
    </template>

    <template v-if="$slots.code" #footer>
      <button class="vp-raw maz:flex maz:w-full maz:items-center maz:justify-between maz:bg-container maz:p-3 maz:transition-all maz:duration-300 maz:hover:bg-surface-400" @click="showCode = !showCode">
        <span class="maz:flex maz:items-center maz:gap-2 maz:text-primary">
          <MazCodeBracket />
          View code
        </span>

        <MazChevronUp :class="{ 'maz:-rotate-180': !showCode }" class="maz:transition-all maz:duration-300" />
      </button>

      <MazExpandAnimation v-model="showCode">
        <div class="code-wrapper maz:flex maz:flex-col maz:gap-4">
          <slot name="code" />
        </div>
      </MazExpandAnimation>
    </template>
  </MazCard>
</template>

<style scoped>
@reference "../main.css";

.component-demo {
  :deep(.m-card__footer) {
    @apply maz:p-0 maz:rounded-b-md;
  }

  :deep(a):not([class^='m-'], [class*=' m-']) {
    @apply maz:text-primary maz:underline;
  }

  :deep(.custom-block) {
    @apply maz:my-0;
  }

  .content {
    &:deep(div[class*='language']) {
      @apply maz:mob-l:rounded;
    }
  }

  &.--no-padding :deep(.m-card__content__wrapper) {
    @apply maz:p-0;
  }

  :deep(div[class*='language']) {
    @apply maz:rounded-none maz:-mx-4! maz:mob-l:mx-0! maz:my-0;

    code {
      @apply maz:px-4;
    }
  }
}
</style>
