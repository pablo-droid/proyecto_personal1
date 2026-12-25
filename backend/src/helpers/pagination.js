export const applyPagination = (query, reqQuery, maxLimit = 10) => {
    const { page: inPage, limit: inLimit, all } = reqQuery;

    if (all === 'true') {
        return { query, page: 1, limit: undefined, all: true };
    }

    const page = Math.max(Number(inPage) || 1, 1);
    const limit = Math.max(Math.min(Number(inLimit) || maxLimit, maxLimit), 1);
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    return { query: query.range(from, to), page, limit, all: false };
}

export const formatPagination = ({ results, count, page, limit, all }) => {
    return {
        results,
        page,
        limit: all ? count : limit,
        total: count,
        totalPages: all ? 1 : Math.ceil(count / limit)
    }
}