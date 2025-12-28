export function fetchDataPromise(url: string) {
  return getData(url);
}

async function getData(url: string) {
  const response = await fetch(url);
  return await response.json();
}
