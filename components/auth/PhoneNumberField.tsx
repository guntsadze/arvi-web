"use client";

import { Input } from "@/components/ui/Input";

interface PhoneNumberFieldProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

/** Georgia-focused app — fixed +995 prefix instead of a full country picker. */
const COUNTRY_PREFIX = "+995";

export const PhoneNumberField = ({
  onChange,
  ...input
}: PhoneNumberFieldProps) => (
  <Input
    {...input}
    id="phone"
    name="phone"
    type="tel"
    inputMode="numeric"
    label="ტელეფონის ნომერი"
    prefix={COUNTRY_PREFIX}
    placeholder="555123456"
    autoComplete="tel-national"
    onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
  />
);

export { COUNTRY_PREFIX };
