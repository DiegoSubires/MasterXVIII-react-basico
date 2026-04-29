interface StandardResponse<T> {
  items: T[];
  totalCount: number;
  totalPages: number;
}

export const genericApiFetch = async <T, R>(
  url: string,
  mapFn: (data: R) => T[],
  options: {
    page?: number;
    limit?: number;
    isManualPaging?: boolean;
    headers?: HeadersInit;
  } = {},
): Promise<StandardResponse<T>> => {
  const {
    page = 1,
    limit = 20,
    isManualPaging = false,
    headers = {},
  } = options;

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error("Network response was not ok");
    const rawData = await response.json();

    let items = mapFn(rawData);
    let totalCount = 0;

    // Lógica de detección de totales según el esquema de cada API
    if (rawData.info?.count) totalCount = rawData.info.count;
    else if (rawData.count) totalCount = rawData.count;
    else if (rawData.total_cards) totalCount = rawData.total_cards;
    else totalCount = items.length;

    if (isManualPaging) {
      const start = (page - 1) * limit;
      items = items.slice(start, start + limit);
    }

    return {
      items,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
    };
  } catch (error) {
    console.error("API Error:", error);
    return { items: [], totalCount: 0, totalPages: 0 };
  }
};
