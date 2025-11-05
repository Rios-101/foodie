// // src/hooks/queries/useUser.ts
// import { useQuery } from "@tanstack/react-query";
// import { getProfile } from "@/api/user";
// import { APICall } from "@/utils/APICall";

// export function useProfile() {
//   return useQuery({
//     queryKey: ["profile"],
//     queryFn: async () => {
//       const res = await APICall(getProfile);
//       return res?.data;
//     },
//   });
// }