export abstract class BaseRepository {
  protected pick<T extends object, K extends keyof T>(
    entity: T,
    fields?: K[],
  ): Pick<T, K> {
    const keys = (fields ?? Object.keys(entity)) as K[];
    const result = {} as Pick<T, K>;

    for (const key of keys) {
      result[key] = entity[key];
    }

    return result;
  }
}
