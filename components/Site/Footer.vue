<script setup>
const settings = useState('settings')
const { internalLink } = useLinks()
const { tr } = useTranslated()
</script>

<template>
  <footer class="footer" aria-describedby="FooterTitle">
    <SiteNewsletter />
    <h2 id="FooterTitle" class="visually-hidden">Footer</h2>
    <div class="container padded grid md:grid-cols-2 gap-6">
      <div class="footer-sponsors md:col-span-2 mb-10">
        <StoryblokComponent
          v-if="settings?.data"
          v-for="blok in settings.data.story.content.footer_logos"
          :blok="blok"
          class="sponsor"
        />
      </div>
      <div class="footer-socials">
        Valencian Music Association (VAM!)
        <SiteSocials v-if="settings?.data" :socials="settings.data.story.content.social_networks" />
      </div>
      <div class="footer-links flex flex-wrap gap-4 md:items-end md:justify-end">
        <NuxtLink
          v-if="settings?.data"
          v-for="link in settings.data.story.content.footer_links"
          :key="link._uid"
          :to="internalLink(link.link.cached_url)"
        >
          {{ tr(link, 'label') }}
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  background-size: cover;
  background-color: var(--color-black);

  &::before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 150px;
    translate: 0 -150px;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 1));
    pointer-events: none;
  }

  a {
    color: var(--color-white);

    &:hover {
      color: var(--color-yellow);
    }
  }

  .socials :deep(a) {
    font-size: 1.75rem;

    &:hover {
      color: var(--color-yellow);
      opacity: 1;
    }
  }
}

.footer-sponsors {
  display: flex;
  flex-wrap: wrap;
  row-gap: var(--spacer-8);
  column-gap: var(--spacer-14);
}
</style>