import {
  UserSearchService,
  UserSearchResponse,
} from '@/lib/services/userSearch.service';
import { useQuery } from '@tanstack/react-query';

export const useUserSearch = (query: string, params?: any) => {
  const searchResults = useQuery<UserSearchResponse>({
    queryKey: ['user-search', query, params],
    queryFn: async () => await UserSearchService.searchUsers(query, params),
    enabled: !!query,
  });

  return { searchResults };
};
