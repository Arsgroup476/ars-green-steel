export const articlesPerPage = 12;

export function archivePath(page: number) {
  return page === 1 ? "/blog" : `/blog?page=${page}`;
}
