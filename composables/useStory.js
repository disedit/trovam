/**
 * Loads a story, with live preview in the Storyblok editor. Throws a 404 if it
 * doesn't exist, or a 503 if Storyblok can't be reached.
 *
 * This replaces useAsyncStoryblok for pages because, on the production server,
 * Nuxt turns errors not made with createError into a generic 500. Storyblok's
 * 404s would be lost, so they are converted while fetching.
 */
export const useStory = async (path, params) => {
  const storyblokApi = useStoryblokApi();

  const request = useAsyncData(`story_${path}`, () =>
    storyblokApi.get(`cdn/stories/${path}`, params).catch((cause) => {
      const notFound = cause?.status === 404;
      throw createError({
        status: notFound ? 404 : 503,
        statusText: notFound ? "Page Not Found" : "Service Unavailable",
        fatal: true,
        cause,
      });
    }),
  );
  const { data, error } = request;
  const story = computed(() => data.value?.data.story);

  // Must be registered before the first await
  onMounted(() => {
    if (!story.value) return;

    useStoryblokBridge(
      story.value.id,
      (updated) => {
        data.value = {
          ...data.value,
          data: { ...data.value.data, story: updated },
        };
      },
      // The API takes a comma-separated string, but the bridge needs an array
      { resolveRelations: params.resolve_relations?.split(",") },
    );
  });

  await request;

  // Rethrown as is, so the server log includes Storyblok's original error
  if (error.value) throw error.value;

  return story;
};
