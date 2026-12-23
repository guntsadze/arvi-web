"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { authService } from "@/services/auth/auth.services";
import { usersService } from "@/services/user/user.service";

interface DangerZoneProps {
  email?: string | null;
  phone?: string | null;
}

/** There are no passwords: retyping the email, or else the phone, confirms. */
export function DangerZone({ email, phone }: DangerZoneProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const expected = email || phone || "";
  const isConfirmed =
    typed.trim().toLowerCase() === expected.toLowerCase() && expected !== "";

  const close = () => {
    setIsOpen(false);
    setTyped("");
  };

  const deleteAccount = async () => {
    setIsDeleting(true);
    try {
      await usersService.deleteMyAccount(
        email ? { confirmEmail: email } : { confirmPhone: phone ?? "" },
      );
      await authService.logout();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ანგარიში ვერ წაიშალა"));
      setIsDeleting(false);
    }
  };

  return (
    <section className="mt-12 space-y-4 rounded-md border border-error/30 p-4">
      <h2 className="flex items-center gap-2 text-sm font-medium text-error">
        <AlertTriangle size={16} />
        ანგარიშის წაშლა
      </h2>

      {isOpen ? (
        <>
          <Input
            label={`ჩაწერე ${expected}`}
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            autoComplete="off"
          />
          <div className="flex gap-2">
            <Button
              variant="danger"
              onClick={deleteAccount}
              disabled={!isConfirmed}
              isLoading={isDeleting}
            >
              სამუდამოდ წაშლა
            </Button>
            <Button variant="secondary" onClick={close} disabled={isDeleting}>
              გაუქმება
            </Button>
          </div>
        </>
      ) : (
        <Button variant="danger" onClick={() => setIsOpen(true)}>
          წაშლა
        </Button>
      )}
    </section>
  );
}
