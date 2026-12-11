import axiosClient from "@/utils/apiClient/api";
import type { ApiListResponse } from "../types";
import type { ProductDummyRes } from "./types";

export const listPosts = async (
  page: number,
  pageSize: number,
): Promise<ApiListResponse<ProductDummyRes>> =>
  await axiosClient.get(`/posts`, {
    params: {
        page: page,
        limit: pageSize
    }
  });

