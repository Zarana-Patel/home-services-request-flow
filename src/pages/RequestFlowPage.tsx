import { useMemo, useState } from "react";
import { submitServiceRequest } from "../api/submitServiceRequest";
import { Button } from "../components/Button";
import { InputField } from "../components/InputField";
import { ReviewRow } from "../components/ReviewRow";
import { SelectField } from "../components/SelectField";
import { StepBadge } from "../components/StepBadge";
import { TextareaField } from "../components/TextareaField";
import {
  ageOptions,
  contactOptions,
  initialForm,
  serviceOptions,
  workTypeOptions,
  type Errors,
  type FormData,
} from "../types/form";
import { formatPhone } from "../utils/formatPhone";
import { validateStep } from "../utils/validateStep";

export function RequestFlowPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [requestId, setRequestId] = useState("");

  const stepTitle = useMemo(() => {
    if (step === 1) return "Choose your service";
    if (step === 2) return "Enter your contact information";
    if (step === 3) return "Tell us about the request";
    if (step === 4) return "Review and submit";
    return "Request submitted";
  }, [step]);

  function updateField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function nextStep() {
    const validation = validateStep(step, form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setStep((prev) => prev + 1);
  }

  function prevStep() {
    setStep((prev) => Math.max(1, prev - 1));
  }

  async function handleSubmit() {
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await submitServiceRequest(form);
      setRequestId(response.requestId);
      setStep(5);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetFlow() {
    setForm(initialForm);
    setErrors({});
    setSubmitError("");
    setRequestId("");
    setStep(1);
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Portfolio Demo
          </p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight">Home Services Request Flow</h1>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            A generic multi-step customer request experience for home services.
          </p>

          <div className="mt-8 flex flex-col gap-5">
            <StepBadge number={1} label="Service" active={step === 1} />
            <StepBadge number={2} label="Contact" active={step === 2} />
            <StepBadge number={3} label="Details" active={step === 3} />
            <StepBadge number={4} label="Review" active={step === 4} />
            <StepBadge number={5} label="Success" active={step === 5} />
          </div>
        </aside>

        <main className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-8">
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-500">Step {step <= 5 ? step : 5} of 5</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">{stepTitle}</h2>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <SelectField
                label="Service category"
                value={form.serviceCategory}
                onChange={(e) => updateField("serviceCategory", e.target.value)}
                error={errors.serviceCategory}
                options={serviceOptions}
                placeholder="Select a service"
              />

              <SelectField
                label="Preferred contact method"
                value={form.contactPreference}
                onChange={(e) => updateField("contactPreference", e.target.value)}
                error={errors.contactPreference}
                options={contactOptions}
                placeholder="Select a contact method"
              />
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6 sm:grid-cols-2">
              <InputField
                label="First name"
                placeholder="Enter first name"
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                error={errors.firstName}
              />

              <InputField
                label="Last name"
                placeholder="Enter last name"
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                error={errors.lastName}
              />

              <InputField
                label="Email"
                type="email"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                error={errors.email}
              />

              <InputField
                label="Phone number"
                placeholder="(555) 123-4567"
                value={form.phoneNumber}
                onChange={(e) => updateField("phoneNumber", formatPhone(e.target.value))}
                error={errors.phoneNumber}
              />

              <InputField
                label="ZIP code"
                inputMode="numeric"
                placeholder="94110"
                value={form.zipCode}
                onChange={(e) => updateField("zipCode", e.target.value.replace(/\D/g, "").slice(0, 5))}
                error={errors.zipCode}
              />
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-6 sm:grid-cols-2">
              <SelectField
                label="Work type"
                value={form.workType}
                onChange={(e) => updateField("workType", e.target.value)}
                error={errors.workType}
                options={workTypeOptions}
                placeholder="Select work type"
              />

              <SelectField
                label="System age"
                value={form.systemAge}
                onChange={(e) => updateField("systemAge", e.target.value)}
                error={errors.systemAge}
                options={ageOptions}
                placeholder="Select age range"
              />

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-800">
                  Is the system currently working?
                </label>
                <div className="flex flex-wrap gap-3">
                  {["Yes", "No", "Partially"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateField("isSystemWorking", option)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        form.isSystemWorking === option
                          ? "border-black bg-black text-white"
                          : "border-gray-300 bg-white text-gray-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {errors.isSystemWorking ? (
                  <p className="mt-1 text-sm text-red-600">{errors.isSystemWorking}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <TextareaField
                  label="Issue description"
                  placeholder="Example: The AC runs, but the home is not cooling evenly."
                  value={form.issueDescription}
                  onChange={(e) => updateField("issueDescription", e.target.value)}
                  error={errors.issueDescription}
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="rounded-3xl border border-gray-200 p-6">
                <ReviewRow label="Service category" value={form.serviceCategory} />
                <ReviewRow label="Preferred contact method" value={form.contactPreference} />
                <ReviewRow label="First name" value={form.firstName} />
                <ReviewRow label="Last name" value={form.lastName} />
                <ReviewRow label="Email" value={form.email} />
                <ReviewRow label="Phone number" value={form.phoneNumber} />
                <ReviewRow label="ZIP code" value={form.zipCode} />
                <ReviewRow label="Work type" value={form.workType} />
                <ReviewRow label="System age" value={form.systemAge} />
                <ReviewRow label="System currently working" value={form.isSystemWorking} />
                <ReviewRow label="Issue description" value={form.issueDescription} />
              </div>

              {submitError ? (
                <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {submitError}
                </div>
              ) : null}
            </div>
          )}

          {step === 5 && (
            <div className="rounded-3xl border border-green-200 bg-green-50 p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-lg font-bold text-white">
                ✓
              </div>
              <h3 className="mt-4 text-2xl font-bold">Request submitted successfully</h3>
              <p className="mt-3 text-sm leading-6 text-gray-700">
                Your request has been received for this portfolio demo flow.
              </p>
              <div className="mt-5 inline-flex rounded-2xl bg-white px-4 py-3 text-sm font-semibold shadow-sm ring-1 ring-green-100">
                Confirmation ID: {requestId}
              </div>
              <div className="mt-6">
                <Button onClick={resetFlow}>Start another request</Button>
              </div>
            </div>
          )}

          {step < 5 && (
            <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button onClick={prevStep} disabled={step === 1 || isSubmitting} variant="secondary">
                Back
              </Button>

              {step < 4 ? (
                <Button onClick={nextStep}>Continue</Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit request"}
                </Button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}