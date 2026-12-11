import axiosClient from "@/utils/apiClient/api";
import type { ProductDummyRes } from "./types";
import type { ApiSingleResponse } from "@/api/types";

export const getPostDetail = async (
  id: string,
): Promise<ApiSingleResponse<ProductDummyRes>> =>
  await axiosClient.get(`/posts/${id}`);
