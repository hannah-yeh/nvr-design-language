// public/ 的檔案路徑要加上網站前綴（basePath），不然上線後會 404
export function withBasePath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
