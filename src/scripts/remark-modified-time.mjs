import { gitLastModified } from './git-dates.mjs';

export function remarkModifiedTime() {
  return function (tree, file) {
    const lastModified = gitLastModified(file.history[0]);
    if (lastModified) file.data.astro.frontmatter.lastModified = lastModified;
  };
}
