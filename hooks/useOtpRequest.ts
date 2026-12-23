import { useEffect, useState } from "react";
import { COUNTRY_PREFIX } from "@/components/auth/PhoneNumberField";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { phoneSchema } from "@/lib/validations/auth";
import { authService } from "@/services/auth/auth.services";

/** Mirrors the backend's per-number resend cooldown (otp.service.ts RESEND_COOLDOWN_SECONDS). */
const RESEND_COOLDOWN_SECONDS = 60;

/** Phone input plus "send me a code", shared by login and phone change. */
export function useOtpRequest(initialError?: string) {
  const [phoneDigits, setPhoneDigits] = useState("");
  const [phoneError, setPhoneError] = useState<string | undefined>();
  const [requestError, setRequestError] = useState(initialError);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const fullPhone = `${COUNTRY_PREFIX}${phoneDigits}`;

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setTimeout(
      () => setCooldownSeconds((seconds) => seconds - 1),
      1000,
    );
    return () => clearTimeout(timer);
  }, [cooldownSeconds]);

  /** Resolves to whether the code was sent. */
  const requestCode = async (): Promise<boolean> => {
    const result = phoneSchema.safeParse({ phone: fullPhone });
    if (!result.success) {
      setPhoneError(
        result.error.issues[0]?.message ?? "ტელეფონის ნომერი არასწორია",
      );
      return false;
    }

    setPhoneError(undefined);
    setRequestError(undefined);
    setIsSendingCode(true);
    try {
      await authService.requestOtp(fullPhone);
      setCooldownSeconds(RESEND_COOLDOWN_SECONDS);
      return true;
    } catch (error) {
      setRequestError(getApiErrorMessage(error, "კოდის გაგზავნა ვერ მოხერხდა"));
      return false;
    } finally {
      setIsSendingCode(false);
    }
  };

  return {
    phoneDigits,
    setPhoneDigits,
    fullPhone,
    phoneError,
    requestError,
    clearRequestError: () => setRequestError(undefined),
    isSendingCode,
    cooldownSeconds,
    requestCode,
  };
}
