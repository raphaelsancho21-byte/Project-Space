const DATABASE_NAME = "project-space";
const DATABASE_VERSION = 1;
const STORE_NAME = "saves";

export class SaveManager {
  private databasePromise: Promise<IDBDatabase> | null = null;

  private openDatabase(): Promise<IDBDatabase> {
    if (this.databasePromise) return this.databasePromise;

    this.databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          database.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Falha ao abrir o banco local."));
    });

    return this.databasePromise;
  }

  async save<T>(id: string, data: T): Promise<void> {
    const database = await this.openDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).put({ id, data, updatedAt: Date.now() });
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Falha ao salvar."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Salvamento cancelado."));
    });
  }

  async load<T>(id: string): Promise<T | null> {
    const database = await this.openDatabase();
    return new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, "readonly")
        .objectStore(STORE_NAME).get(id);
      request.onsuccess = () => resolve((request.result?.data as T | undefined) ?? null);
      request.onerror = () => reject(request.error ?? new Error("Falha ao carregar."));
    });
  }
}
