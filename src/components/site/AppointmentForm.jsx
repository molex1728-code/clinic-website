import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { submitAppointmentRequest } from "@/lib/server-fns";
import { CLINIC, SERVICE_OPTIONS, whatsappUrl } from "@/lib/content";
import { TIME_SLOTS, eatTodayValue, isSunday } from "@/lib/hours";
import { cn } from "@/lib/utils";

const EMPTY = {
  full_name: "",
  phone: "",
  email: "",
  service: "",
  doctor: "",
  preferred_date: "",
  preferred_time: "",
  message: "",
  consent: false,
  company: "",
};

export default function AppointmentForm({ initialService = "", initialDoctor = "" }) {
  const { c, lang } = useLang();
  const submit = useServerFn(submitAppointmentRequest);
  const services = SERVICE_OPTIONS[lang] ?? SERVICE_OPTIONS.en;

  const [mode, setMode] = useState(initialService === "referral" ? "referral" : "patient");
  const [values, setValues] = useState({
    ...EMPTY,
    service: initialService || "",
    doctor: initialDoctor || "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(eatTodayValue());
  }, []);

  useEffect(() => {
    if (initialService) setValues((current) => ({ ...current, service: initialService }));
    if (initialDoctor) setValues((current) => ({ ...current, doctor: initialDoctor }));
    if (initialService === "referral") setMode("referral");
  }, [initialService, initialDoctor]);

  const setField = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, generic: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.full_name.trim().length < 2) next.full_name = c.form.errors.name;
    const digits = values.phone.replace(/[^\d]/g, "");
    if (!values.phone.trim()) next.phone = c.form.errors.phone;
    else if (digits.length < 9) next.phone = c.form.errors.phoneInvalid;
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = c.form.errors.email;
    }
    if (!values.service) next.service = c.form.errors.service;
    if (!values.preferred_date) next.preferred_date = c.form.errors.date;
    else if (minDate && values.preferred_date < minDate) next.preferred_date = c.form.errors.datePast;
    else if (isSunday(values.preferred_date)) next.preferred_date = c.form.errors.dateSunday;
    if (values.preferred_time) {
      const inRange = TIME_SLOTS.some((slot) => slot.value === values.preferred_time);
      if (!inRange) next.preferred_time = c.form.errors.timeRange;
    }
    if (!values.consent) next.consent = c.form.errors.consent;
    return next;
  };

  const whatsappHref = useMemo(() => {
    const lines = [
      `${c.form.name}: ${values.full_name || "-"}`,
      `${c.form.phone}: ${values.phone || "-"}`,
      values.email ? `${c.form.email}: ${values.email}` : null,
      `${c.form.service}: ${services.find((s) => s.value === values.service)?.label ?? "-"}`,
      values.doctor ? `${c.form.doctor}: ${values.doctor}` : null,
      `${c.form.date}: ${values.preferred_date || "-"}`,
      values.preferred_time ? `${c.form.time}: ${values.preferred_time}` : null,
      values.message ? `${c.form.message}: ${values.message}` : null,
    ].filter(Boolean);
    return whatsappUrl(`${mode === "referral" ? c.form.modeReferral : c.form.modePatient}\n${lines.join("\n")}`);
  }, [values, services, mode, c.form]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (values.company) return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      document.getElementById(`field-${firstField}`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      await submit({
        data: {
          full_name: values.full_name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          request_type: mode,
          service: values.service,
          doctor: values.doctor,
          preferred_date: values.preferred_date,
          preferred_time: values.preferred_time,
          message: values.message.trim(),
          consent: true,
          company: values.company,
        },
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrors({ generic: c.form.errors.generic });
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-card border border-teal/20 bg-white p-7 shadow-soft sm:p-9">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-teal-soft text-teal">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-2xl font-semibold text-navy">{c.form.success.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-navy/70">{c.form.success.text}</p>

        <div className="mt-7 rounded-2xl bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/50">
            {c.form.success.timelineTitle}
          </p>
          <ol className="mt-4 space-y-4">
            {c.form.success.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-sm text-navy/75">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={CLINIC.tel}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            {c.contact.callTitle}: {CLINIC.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setValues({ ...EMPTY });
              setStatus("idle");
            }}
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-navy/20 px-5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
          >
            {c.form.success.another}
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (field) =>
    cn(
      "min-h-12 w-full rounded-xl border bg-white px-4 text-sm text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-teal focus:ring-2 focus:ring-teal/20",
      errors[field] ? "border-destructive" : "border-border"
    );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-card border border-border/70 bg-white p-6 shadow-soft sm:p-8">
      <div className="flex flex-wrap gap-2 rounded-full bg-surface p-1">
        {[
          { key: "patient", label: c.form.modePatient },
          { key: "referral", label: c.form.modeReferral },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setMode(tab.key)}
            aria-pressed={mode === tab.key}
            className={cn(
              "min-h-10 flex-1 rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm",
              mode === tab.key ? "bg-white text-navy shadow-soft" : "text-navy/60 hover:text-navy"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="field-full_name" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.name} <span className="text-destructive">*</span>
          </label>
          <input
            id="field-full_name"
            value={values.full_name}
            onChange={(event) => setField("full_name", event.target.value)}
            placeholder={c.form.namePlaceholder}
            autoComplete="name"
            aria-invalid={Boolean(errors.full_name)}
            className={inputClass("full_name")}
          />
          {errors.full_name ? <p className="mt-1.5 text-xs text-destructive">{errors.full_name}</p> : null}
        </div>

        <div>
          <label htmlFor="field-phone" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.phone} <span className="text-destructive">*</span>
          </label>
          <input
            id="field-phone"
            value={values.phone}
            onChange={(event) => setField("phone", event.target.value)}
            placeholder={c.form.phonePlaceholder}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass("phone")}
          />
          {errors.phone ? <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="field-email" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.email}
          </label>
          <input
            id="field-email"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            placeholder={c.form.emailPlaceholder}
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={inputClass("email")}
          />
          {errors.email ? <p className="mt-1.5 text-xs text-destructive">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="field-service" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.service} <span className="text-destructive">*</span>
          </label>
          <select
            id="field-service"
            value={values.service}
            onChange={(event) => setField("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            className={inputClass("service")}
          >
            <option value="">{c.form.servicePlaceholder}</option>
            {services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
          {errors.service ? <p className="mt-1.5 text-xs text-destructive">{errors.service}</p> : null}
        </div>

        <div>
          <label htmlFor="field-doctor" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.doctor}
          </label>
          <select
            id="field-doctor"
            value={values.doctor}
            onChange={(event) => setField("doctor", event.target.value)}
            className={inputClass("doctor")}
          >
            <option value="">{c.form.doctorNone}</option>
            {c.doctors.items.map((doctor) => (
              <option key={doctor.id} value={doctor.name}>
                {doctor.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="field-preferred_date" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.date} <span className="text-destructive">*</span>
          </label>
          <input
            id="field-preferred_date"
            type="date"
            min={minDate || undefined}
            value={values.preferred_date}
            onChange={(event) => setField("preferred_date", event.target.value)}
            aria-invalid={Boolean(errors.preferred_date)}
            className={inputClass("preferred_date")}
          />
          {errors.preferred_date ? (
            <p className="mt-1.5 text-xs text-destructive">{errors.preferred_date}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="field-preferred_time" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.time}
          </label>
          <select
            id="field-preferred_time"
            value={values.preferred_time}
            onChange={(event) => setField("preferred_time", event.target.value)}
            className={inputClass("preferred_time")}
          >
            <option value="">{c.form.timePlaceholder}</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
          {errors.preferred_time ? (
            <p className="mt-1.5 text-xs text-destructive">{errors.preferred_time}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-message" className="mb-1.5 block text-xs font-semibold text-navy/70">
            {c.form.message}
          </label>
          <textarea
            id="field-message"
            value={values.message}
            onChange={(event) => setField("message", event.target.value)}
            placeholder={c.form.messagePlaceholder}
            rows={3}
            maxLength={1000}
            className={cn(inputClass("message"), "min-h-24 py-3")}
          />
          {mode === "referral" ? <p className="mt-1.5 text-xs text-navy/55">{c.form.referralNote}</p> : null}
        </div>
      </div>

      {/* Honeypot: hidden from people, filled by bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="field-company">Company</label>
        <input
          id="field-company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(event) => setField("company", event.target.value)}
        />
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-navy/70">
        <input
          id="field-consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => setField("consent", event.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-border text-teal accent-teal"
        />
        <span>{c.form.consent}</span>
      </label>
      {errors.consent ? <p className="mt-1.5 text-xs text-destructive">{errors.consent}</p> : null}

      <p className="mt-5 rounded-xl bg-surface px-4 py-3 text-[0.72rem] leading-relaxed text-navy/60">
        {c.form.privacyNote}
      </p>

      {errors.generic ? (
        <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
          {errors.generic}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "submitting" ? c.form.submitting : c.form.submit}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-teal/40 px-6 text-sm font-semibold text-teal transition-colors hover:bg-teal-soft"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {c.form.whatsapp}
        </a>
      </div>
    </form>
  );
}