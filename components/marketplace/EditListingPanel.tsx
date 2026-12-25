"use client";

import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Save,
  FileText,
  Phone,
  ShieldCheck,
  Loader2,
  Check,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { Select, toSelectOptions } from "../ui/Select";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";
import { Checkbox } from "../ui/Checkbox";
import { InspectionFields } from "./inspection/InspectionFields";
import {
  INSPECTION_DEFAULTS,
  inspectionToSend,
} from "./inspection/inspectionValues";
import { CURRENCIES } from "@/types/listing.types";

interface EditListingPanelProps {
  listing: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: any) => void;
  updateFn: (id: string, data: any) => Promise<any>;
}

type TabId = "info" | "contact" | "inspection";

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "info", label: "მონაცემები", icon: FileText },
  { id: "contact", label: "კონტაქტი", icon: Phone },
  { id: "inspection", label: "შემოწმება", icon: ShieldCheck },
];

export const EditListingPanel = ({
  listing,
  isOpen,
  onClose,
  onSave,
  updateFn,
}: EditListingPanelProps) => {
  const [activeTab, setActiveTab] = useState<TabId>("info");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const savedInspection = listing?.vehicleInspections?.[0];
  const hadInspection = !!savedInspection;

  const form = useForm({
    values: listing
      ? {
          ...listing,
          price: listing.price,
          withInspection: hadInspection,
          inspection: savedInspection ?? INSPECTION_DEFAULTS,
        }
      : {},
  });
  const { register, handleSubmit, control } = form;

  // მნიშვნელობების სათვალთვალოდ რეალურ დროში (ვიზუალური ეფექტებისთვის)
  const watchedValues = useWatch({ control });

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      const payload = {
        ...data,
        price: Number(data.price),
        inspection: data.withInspection
          ? inspectionToSend(data.inspection)
          : undefined,
      };
      const updated = await updateFn(listing.id, payload);
      onSave(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setSaving(false);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 h-full z-[80] w-full max-w-lg bg-surface-1 border-l border-border flex flex-col shadow-2xl"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-background shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-highlight animate-pulse" />
                <span className="text-[11px] font-mono font-black uppercase tracking-[0.2em] text-accent">
                  რედაქტირება
                </span>
                <ChevronRight size={12} className="text-text-muted" />
                <span className="text-[11px] font-mono text-text-secondary uppercase truncate max-w-[150px]">
                  {listing?.title}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-text-primary hover:text-text-secondary hover:bg-surface-1-hover transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* TABS */}
            <div className="flex border-b border-border shrink-0">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 text-[11px] font-mono uppercase tracking-widest transition-all",
                    activeTab === tab.id
                      ? "text-accent border-b-2 border-accent bg-accent/5"
                      : "text-text-primary hover:text-text-secondary border-b-2 border-transparent",
                  )}
                >
                  <tab.icon size={12} /> {tab.label}
                </button>
              ))}
            </div>

            {/* CONTENT */}
            <FormProvider {...form}>
              <form
                id="edit-form"
                onSubmit={handleSubmit(onSubmit)}
                className="flex-1 overflow-y-auto p-5"
              >
                <AnimatePresence mode="wait">
                  {activeTab === "info" && (
                    <motion.div
                      key="info"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-5"
                    >
                      <SectionLabel>ძირითადი</SectionLabel>
                      <Input label="სათაური" {...register("title")} />
                      <Textarea
                        label="აღწერა"
                        rows={5}
                        {...register("description")}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="ფასი"
                          type="number"
                          {...register("price")}
                        />
                        <Select
                          label="ვალუტა"
                          options={toSelectOptions(CURRENCIES)}
                          {...register("currency")}
                        />
                      </div>
                      <Input label="ქალაქი" {...register("location")} />
                    </motion.div>
                  )}

                  {activeTab === "contact" && (
                    <motion.div
                      key="contact"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-5"
                    >
                      <SectionLabel>კონტაქტი</SectionLabel>
                      <Input
                        label="ტელეფონი"
                        type="tel"
                        {...register("phone")}
                      />
                      <Input
                        label="ელფოსტა"
                        type="email"
                        {...register("email")}
                      />
                      <Toggle
                        label="შემიძლია შეტყობინების მიღება"
                        name="allowMessages"
                        register={register}
                        checked={watchedValues.allowMessages}
                      />
                    </motion.div>
                  )}

                  {activeTab === "inspection" && (
                    <motion.div
                      key="inspection"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-6"
                    >
                      {!hadInspection && (
                        <Checkbox
                          label="ტექნიკური შემოწმების დამატება"
                          {...register("withInspection")}
                        />
                      )}
                      {watchedValues.withInspection && <InspectionFields />}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </FormProvider>

            {/* FOOTER */}
            <div className="px-5 py-4 border-t border-border bg-background shrink-0">
              <button
                type="submit"
                form="edit-form"
                disabled={saving}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3 font-mono font-black text-[11px] uppercase tracking-[0.15em] transition-all",
                  saved
                    ? "bg-success text-background"
                    : "bg-primary hover:bg-primary-hover text-primary-foreground active:scale-[0.98]",
                  saving && "opacity-70 cursor-not-allowed",
                )}
              >
                {saving ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : saved ? (
                  <Check size={14} />
                ) : (
                  <Save size={14} />
                )}
                {saving ? "ინახება..." : saved ? "შენახულია" : "შენახვა"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
};

// ────────────────────────────────────────────────────────────────
// HELPERS
// ────────────────────────────────────────────────────────────────

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-2">
    <div className="h-px flex-1 bg-surface-2" />
    <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-text-primary px-2">
      {children}
    </span>
    <div className="h-px flex-1 bg-surface-2" />
  </div>
);

const Toggle = ({
  label,
  name,
  register,
  checked,
}: {
  label: string;
  name: string;
  register: any;
  checked: boolean;
}) => (
  <label className="flex items-center justify-between w-full p-3 bg-background border border-border hover:border-border transition-colors cursor-pointer group">
    {/* დამალული ინპუტი, რომელიც მართავს ფორმის მნიშვნელობას */}
    <input type="checkbox" {...register(name)} className="hidden" />
    <span className="text-[11px] font-mono text-text-secondary uppercase tracking-wider">
      {label}
    </span>
    <div
      className={cn(
        "relative w-8 h-4 transition-colors",
        checked ? "bg-primary" : "bg-surface-2",
      )}
    >
      <div
        className={cn(
          "absolute top-0.5 w-3 h-3 bg-white transition-all",
          checked ? "left-[18px]" : "left-0.5",
        )}
      />
    </div>
  </label>
);
