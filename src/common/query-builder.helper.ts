import { Repository, SelectQueryBuilder } from 'typeorm';

export class QueryBuilderHelper<T> {
  private alias: string;
  private qb: SelectQueryBuilder<T>;

  constructor(
    private repo: Repository<T>,
    alias?: string,
  ) {
    this.alias = alias ?? repo.metadata.tableName;
    this.qb = this.repo.createQueryBuilder(this.alias);
  }

  where(condition: string, params?: Record<string, any>) {
    this.qb.andWhere(condition, params);
    return this;
  }

  orWhere(condition: string, params?: Record<string, any>) {
    this.qb.orWhere(condition, params);
    return this;
  }

  orderBy(field: string, order: 'ASC' | 'DESC' = 'ASC') {
    this.qb.addOrderBy(`${this.alias}.${field}`, order);
    return this;
  }

  paginate(page: number, limit: number) {
    this.qb.skip((page - 1) * limit).take(limit);
    return this;
  }

  leftJoin(joinTable: string, alias: string, condition?: string) {
    this.qb.leftJoinAndSelect(`${this.alias}.${joinTable}`, alias, condition);
    return this;
  }

  getMany() {
    return this.qb.getMany();
  }

  getOne() {
    return this.qb.getOne();
  }

  getCount() {
    return this.qb.getCount();
  }

  getRawMany() {
    return this.qb.getRawMany();
  }
}
