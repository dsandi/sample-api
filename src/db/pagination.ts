import pool from "./connection.js";

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export async function paginate<T>(
  tableName: string,
  params: PaginationParams,
  whereClause: string = "1=1",
  values: unknown[] = [],
): Promise<PaginatedResult<T>> {
  const page = Math.max(1, params.page || 1);
  const limit = Math.max(1, params.limit || 10);
  const offset = (page - 1) * limit;

  const countRes = await pool.query(
    `SELECT COUNT(*) FROM ${tableName} WHERE ${whereClause}`,
    values,
  );
  const total = parseInt(countRes.rows[0].count);

  const dataRes = await pool.query(
    `SELECT * FROM ${tableName} WHERE ${whereClause} LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
    [...values, limit, offset],
  );

  return {
    data: dataRes.rows,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}
