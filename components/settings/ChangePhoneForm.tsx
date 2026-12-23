"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { OtpCodeField } from "@/components/auth/OtpCodeField";
import { PhoneNumberField } from "@/components/auth/PhoneNumberField";
import { Button } from "@/components/ui/Button";
import { useOtpRequest } from "@/hooks/useOtpRequest";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { authService } from "@/services/auth/auth.services";

interface ChangePhoneFormProps {
  onChanged: (phone: string) => void;
  onCancel: () => void;
}

export function ChangePhoneForm({ onChanged, onCancel }: ChangePhoneFormProps) {
  const otp = useOtpRequest();
  const [isCodeStep, setIsCodeStep] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string | undefined>();
  const [isSaving, setIsSaving] = useState(false);

  const sendCode = async () => {
    if (!(await otp.requestCode())) return;
    setCode("");
    setCodeError(undefined);
    setIsCodeStep(true);
  };

  const savePhone = async () => {
    setIsSaving(true);
    try {
      const { phone } = await authService.changePhone(otp.fullPhone, code);
      toast.success("ტელეფონის ნომერი შეიცვალა");
      onChanged(phone);
    } catch (error) {
      setCodeError(getApiErrorMessage(error, "კოდი არასწორია ან ვადაგასულია"));
      setIsSaving(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void (isCodeStep ? savePhone() : sendCode());
  };

  const error = codeError ?? otp.requestError;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isCodeStep ? (
        <>
          <p className="text-sm text-text-primary">{otp.fullPhone}</p>
          <OtpCodeField
            value={code}
            onChange={(value) => {
              setCode(value);
              setCodeError(undefined);
            }}
            disabled={isSaving}
            autoFocus
          />
        </>
      ) : (
        <PhoneNumberField
          value={otp.phoneDigits}
          onChange={otp.setPhoneDigits}
          error={otp.phoneError}
          disabled={otp.isSendingCode}
          autoFocus
        />
      )}

      {error && <p className="text-xs text-error">{error}</p>}

      <div className="flex flex-wrap justify-end gap-2">
        {isCodeStep && (
          <Button
            type="button"
            variant="ghost"
            onClick={sendCode}
            disabled={otp.cooldownSeconds > 0 || otp.isSendingCode}
          >
            {otp.cooldownSeconds > 0
              ? `ხელახლა გაგზავნა (${otp.cooldownSeconds}წმ)`
              : "კოდის ხელახლა გაგზავნა"}
          </Button>
        )}
        <Button type="button" variant="secondary" onClick={onCancel}>
          გაუქმება
        </Button>
        <Button
          type="submit"
          isLoading={isSaving || otp.isSendingCode}
          disabled={isCodeStep && code.length !== 6}
        >
          {isCodeStep ? "დადასტურება" : "კოდის გაგზავნა"}
        </Button>
      </div>
    </form>
  );
}
