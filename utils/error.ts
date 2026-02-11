export const error = (page: any, message: string) => {
  console.error('\x1b[31m%s\x1b[0m', message);
  page.pause();
};