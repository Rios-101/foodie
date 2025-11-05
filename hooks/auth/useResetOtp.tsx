
import { useMutation } from "@tanstack/react-query";
import { resetOtp } from "../../utils/endpoint";
import { APICall } from "../../utils/functions";

export function useResetOtp() {

    return useMutation({
        mutationFn: async (data: { email: string; }) => {
            const response = await APICall(resetOtp, data, true);
            return response?.data;
        }
    });
}
