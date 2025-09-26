// base.repository.ts
import { Repository, SelectQueryBuilder } from 'typeorm';

interface QueryParams {
  page?: number;
  limit?: number;
  filters?: Record<string, any>;
  orderBy?: Record<string, 'ASC' | 'DESC'>;
}

export class BaseRepository<T> extends Repository<T> {
  async findWithQuery(
    alias: string,
    params: QueryParams = {},
  ): Promise<{ data: T[]; total: number; page: number; limit: number }> {
    const { page = 1, limit = 10, filters = {}, orderBy = {} } = params;

    let qb: SelectQueryBuilder<T> = this.createQueryBuilder(alias);

    // Apply filters dynamically
    Object.entries(filters).forEach(([field, value]) => {
      if (value !== undefined && value !== null) {
        qb = qb.andWhere(`${alias}.${field} = :${field}`, { [field]: value });
      }
    });

    // Apply sorting
    Object.entries(orderBy).forEach(([field, order]) => {
      qb = qb.addOrderBy(`${alias}.${field}`, order);
    });

    // Pagination
    qb = qb.skip((page - 1) * limit).take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
    };
  }
}
