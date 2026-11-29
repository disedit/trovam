<script setup>
const props = defineProps({
  content: {
    type: Object,
    required: true
  }
})

const { internalLink } = useLinks()

/* Links to other pages keep the current language */
const localizeLinks = (node) => ({
  ...node,
  ...(node.content && { content: node.content.map(localizeLinks) }),
  ...(node.marks && {
    marks: node.marks.map(mark => mark.type === 'link' && mark.attrs?.linktype === 'story'
      ? { ...mark, attrs: { ...mark.attrs, href: internalLink(mark.attrs.href) } }
      : mark
    )
  })
})

const renderedContent = computed(() => {
  return renderRichText(props.content && localizeLinks(props.content))
})
</script>

<template>
  <div v-html="renderedContent" class="rich-text-rendered" />
</template>
