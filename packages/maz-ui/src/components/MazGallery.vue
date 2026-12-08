<script lang="ts" setup>
import { MazNoImage } from '@maz-ui/icons/lazy/MazNoImage'
import { computed, onBeforeMount } from 'vue'
import { vFullscreenImg } from '../directives/vFullscreenImg.ts'
import { vLazyImg } from '../directives/vLazyImg.ts'

export type MazGalleryImage
  = | {
    thumbnail?: string
    src: string
    alt?: string
  }
  | string

export interface MazGalleryProps {
  /**
   *  Array of string or object: `['https://via.placeholder.com/500', 'https://via.placeholder.com/600']` or `[{ slug: 'https://via.placeholder.com/500', alt: 'image descripton' }, { slug: 'https://via.placeholder.com/600', alt: 'image descripton' }]`
   */
  images?: MazGalleryImage[]
  /**
   * Images count shown (max: 5)
   * @type number
   * @default 5
   */
  displayedCount?: number
  /**
   * Remove transparent layer with the remain count (ex: +2)
   * @type boolean
   * @default true
   */
  remaining?: boolean
  /**
   * Height of gallery - set to `false` to remove default height
   * @type number | string | false
   * @default 150
   */
  height?: number | string | false
  /**
   * Width of gallery - set to `false` to remove default width
   * @type number | string | false
   * @default '100%'
   */
  width?: number | string | false
  /**
   * Disable the border radius of the gallery
   * @type boolean
   * @default false
   */
  radius?: boolean
  /**
   * Disable full size display when clicking on image
   * @type boolean
   * @default false
   */
  zoom?: boolean
  /**
   * Layer with photography icon when no images is provided
   * @type boolean
   * @default true
   */
  hasEmptyLayer?: boolean
  /**
   * Lazy load image - if false, images are directly loaded
   * @type boolean
   * @default true
   */
  lazy?: boolean
  /**
   * Disable blur effect on image hover
   * @type boolean
   * @default true
   */
  blur?: boolean
  /**
   * Disable scale animation effect on image hover
   * @type boolean
   * @default true
   */
  scale?: boolean
  /**
   * Choose color of borders between images - Should be a CSS color or CSS variable - Ex: `#000`
   * @type string
   * @default 'transparent'
   */
  separatorColor?: string
  /**
   * Choose background color of the gallery - Should be a CSS color or CSS variable - Ex: `#000`
   * @type string
   * @default undefined
   */
  backgroundColor?: string
}

const {
  images = [],
  displayedCount = 5,
  remaining = true,
  height = '100%',
  width = '100%',
  radius = true,
  zoom = true,
  hasEmptyLayer = true,
  lazy = true,
  blur = true,
  scale = true,
  separatorColor = 'transparent',
  backgroundColor = undefined,
} = defineProps<MazGalleryProps>()

onBeforeMount(() => {
  if (displayedCount > 5)
    console.warn('[MazUI](m-gallery) The maximum of "displayed-count" is 5')
})

const sizeStyle = computed(() => {
  return {
    ...(width === false
      ? {}
      : {
          flex: `0 0 ${typeof width}` === 'number'
            ? `${width}px`
            : width,
          width: typeof width === 'number'
            ? `${width}px`
            : width,
        }),
    ...(height === false
      ? {}
      : {
          height: typeof height === 'number'
            ? `${height}px`
            : `${height}`,
          minHeight: typeof height === 'number'
            ? `${height}px`
            : `${height}`,
        }),
  }
})
const imagesCount = computed(() => {
  return displayedCount <= 5
    ? displayedCount
    : 5
})
const numberImagesRemaining = computed(() => {
  return (
    images.length
    - (images.length < imagesCount.value
      ? images.length
      : imagesCount.value)
  )
})
const imagesNormalized = computed(() => {
  return images.map(image =>
    typeof image === 'object'
      ? { ...image, thumbnail: image.thumbnail ?? image.src }
      : { src: image, thumbnail: image, alt: undefined },
  )
})
const imagesShown = computed(() => {
  return imagesNormalized.value.slice(0, imagesCount.value)
})
const imagesHidden = computed(() => {
  return imagesNormalized.value.slice(imagesCount.value, images.length)
})
function getItemClass(index: number, total: number) {
  const position = index + 1
  const fromEnd = total - index
  const isLast = fromEnd === 1

  return [
    index === 0 ? 'maz:border-s-0' : 'maz:border-s-2',
    (position === 3 && (isLast || fromEnd === 2)) || position === 4 || position === 5 ? 'maz:border-t-2' : '',
    {
      1: isLast ? 'maz:inset-s-0 maz:top-0 maz:h-full maz:w-full' : 'maz:inset-s-0 maz:top-0 maz:h-full maz:w-1/2',
      2: [
        'maz:inset-s-1/2 maz:top-0',
        isLast ? 'maz:h-full' : 'maz:h-1/2',
        fromEnd === 4 ? 'maz:w-1/4' : 'maz:w-1/2',
      ],
      3: [
        fromEnd === 3 ? 'maz:inset-s-3/4 maz:top-0' : 'maz:inset-s-1/2 maz:top-1/2',
        'maz:h-1/2',
        isLast ? 'maz:w-1/2' : 'maz:w-1/4',
      ],
      4: ['maz:top-1/2 maz:h-1/2 maz:w-1/4', isLast ? 'maz:inset-s-3/4' : 'maz:inset-s-1/2'],
      5: 'maz:inset-s-3/4 maz:top-1/2 maz:h-1/2 maz:w-1/4',
    }[position] ?? 'maz:top-0 maz:h-1/2 maz:w-full',
  ]
}

function shouldHaveRemainingLayer(index: number): boolean {
  if (!remaining)
    return false

  return (numberImagesRemaining.value && index + 1) === imagesShown.value.length
}
</script>

<template>
  <div
    v-if="images.length > 0 || hasEmptyLayer"
    class="m-gallery m-reset-css maz:relative maz:flex maz:overflow-hidden"
    data-maz-lightbox-group
    :style="[sizeStyle, {
      '--gallery-separator-color': separatorColor,
      '--gallery-background-color': backgroundColor,
    }]"
    :class="{
      '--radius': radius,
      'maz:rounded-md': radius,
      'maz:bg-(--gallery-background-color)': !!backgroundColor,
    }"
  >
    <section class="m-gallery__wrapper maz:flex maz:flex-1">
      <figure
        v-for="(image, i) in imagesShown"
        :key="i"
        class="m-gallery__item maz:absolute maz:m-0 maz:my-0! maz:flex maz:flex-center maz:overflow-hidden maz:border-(--gallery-separator-color) maz:p-0"
        :class="[`m-gallery__item--${i + 1}`, getItemClass(i, imagesShown.length)]"
      >
        <img
          v-lazy-img:bg-image="{ src: image.thumbnail, disabled: !lazy }"
          v-fullscreen-img="{
            src: image.src,
            alt: image.alt,
            disabled: !zoom || shouldHaveRemainingLayer(i),
            blurOnHover: blur,
            scaleOnHover: scale,
          }"
          class="m-gallery__item__image maz:size-full maz:max-w-full maz:flex-1 maz:bg-cover maz:bg-center maz:bg-no-repeat"
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
          :alt="image.alt"
          loading="lazy"
        >
        <div
          v-if="shouldHaveRemainingLayer(i)"
          v-fullscreen-img="{
            src: image.src,
            alt: image.alt,
            disabled: !zoom,
            blurOnHover: false,
            scaleOnHover: scale,
          }"
          class="m-gallery__remaining-layer maz:absolute maz:inset-0 maz:flex maz:flex-center maz:bg-overlay/30 maz:backdrop-blur-xs"
        >
          <span class="maz:text-3xl maz:text-white">+{{ numberImagesRemaining }}</span>
        </div>
      </figure>
      <div
        v-if="hasEmptyLayer && images.length === 0"
        class="m-gallery__empty-layer maz:flex maz:w-full maz:flex-center maz:bg-surface-600 maz:text-foreground maz:dark:bg-surface-400"
        :class="{ 'maz:rounded-xl': radius }"
        :style="[sizeStyle]"
      >
        <MazNoImage class="maz:size-8" />
      </div>
    </section>
    <div
      v-for="(image, i) in imagesHidden"
      :key="i"
      v-fullscreen-img="{ src: image.src, disabled: !zoom }"
      class="m-gallery__hidden maz:hidden"
    />
  </div>
</template>
