import localforage from "localforage";
import { type CartStorageItem, Product } from "./definitions";

//настройка хранилища
localforage.config({
  name: "avionStore",
  storeName: "userCart",
  driver: [
    localforage.INDEXEDDB, // Приоритетный драйвер
    localforage.LOCALSTORAGE, // Фолбэк
  ],
});

//обертка с методами
export const storage = {
// Сохранить корзину
  async setCart(items: Product[]): Promise<void> {
    try {
      await localforage.setItem('userCart', items);
    } catch (error) {
      console.error('Ошибка сохранения корзины:', error);
    }
  },
// Загрузить корзину
  async getCart(): Promise <Product[]> {
    try {
      return (await localforage.getItem<Product[]>('userCart') || []);
    } catch (error) {
      console.error('Ошибка загрузки корзины:', error);
      return [];
    }
  },
// Удалить элемент из корзины
  async removeProduct(): Promise<void> {
    try {
      return (await localforage.removeItem('userCart'));
    } catch (error) {
      console.error('Ошибка очистки корзины:', error);
    }
  },
}