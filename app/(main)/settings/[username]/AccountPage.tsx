"use client";

import { useState } from "react";
import { Mail, Pencil, Phone } from "lucide-react";
import { ChangePhoneForm } from "@/components/settings/ChangePhoneForm";
import type { User } from "@/types/user";
import { DangerZone } from "../DangerZone";

// The email comes from Google and is read-only: the backend has no way to
// send a confirmation letter, so it can't prove a typed address. The phone
// changes only with an SMS code sent to the new number.
export default function AccountSettingsPage({ user }: { user: User }) {
  const [phone, setPhone] = useState(user.phone);
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-10">
      <div>
        <h1 className="text-lg font-semibold text-text-primary">
          ანგარიშის პარამეტრები
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          მართე შენი საკონტაქტო ინფორმაცია
        </p>
      </div>

      <section className="glass-card space-y-4 p-6">
        <h2 className="text-sm font-semibold text-text-primary">
          საკონტაქტო ინფორმაცია
        </h2>

        <div className="flex items-center gap-3 text-sm">
          <Mail size={14} className="shrink-0 text-text-muted" />
          <span className="text-text-primary">{user.email || "—"}</span>
        </div>

        {isEditingPhone ? (
          <ChangePhoneForm
            onCancel={() => setIsEditingPhone(false)}
            onChanged={(newPhone) => {
              setPhone(newPhone);
              setIsEditingPhone(false);
            }}
          />
        ) : (
          <div className="flex items-center gap-3 text-sm">
            <Phone size={14} className="shrink-0 text-text-muted" />
            <span className="text-text-primary">
              {phone || "დამატებული არ არის"}
            </span>
            <button
              type="button"
              onClick={() => setIsEditingPhone(true)}
              aria-label="ტელეფონის ნომრის შეცვლა"
              className="ml-auto text-text-muted transition-colors hover:text-primary"
            >
              <Pencil size={16} />
            </button>
          </div>
        )}
      </section>

      <DangerZone email={user.email} phone={phone} />
    </div>
  );
}
