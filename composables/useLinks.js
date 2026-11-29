export const useLinks = () => {
  const { locale } = useI18n();

  return {
    internalLink: (link) => {
      if (!link) return "";

      // Without trailing slashes, like the canonical URLs
      const path = `/${link}`.replace(/^\/+/, "/").replace(/(.)\/+$/, "$1");

      // Keep links that already point to a specific language
      if (locale.value === "ca" || /^\/(es|en)(\/|$)/.test(path)) {
        return path;
      }

      return `/${locale.value}${path === "/" ? "" : path}`;
    },
  };
};
