import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPostDetail } from "./getDetail";
import { listPosts } from "./list";
import axiosClient from "@/utils/apiClient/api";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

export const usePostModule = () => {
  const queryClient = useQueryClient();

  const useGetPostDetail = (id: string) => {
    const { data, isLoading } = useQuery({
      queryKey: ["post/detail", id],
      queryFn: () => getPostDetail(id),
    });

    return { data, isLoading };
  };

  const useListPosts = (page: number, pageSize: number) => {
    const { data, isLoading } = useQuery({
      queryKey: ["post/list", page, pageSize],
      queryFn: () => listPosts(page, pageSize),
    });

    return { data, isLoading };
  };

  const usePostPost = () => {
    const { mutate, isPending } = useMutation({
      mutationFn: (data: { title: string }) => {
        return axiosClient.post(`/posts`, data);
      },
      onSuccess() {
        toast.success("Post created successfully");
        queryClient.invalidateQueries({
          queryKey: ["post/list"],
        });
      },
      onError(error: AxiosError<{ message: string }>) {
        toast.error(error.response?.data.message as string);
      },
    });

    return { mutate, isPending };
  };

  return {
    useGetPostDetail,
    useListPosts,
    usePostPost,
  };
};
