"use client";

import { useEffect, useState, type FormEvent } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import {
  validate,
  initialValues,
  ROUTES,
  SLOTS,
  type FormValues,
  type Application,
} from "./validate";

type Touched = Record<keyof FormValues, boolean>;

const STORAGE_KEY = "lastApplication";
const allFields = Object.keys(initialValues) as (keyof FormValues)[];

function makeTouched(value: boolean): Touched {
  return {
    fullName: value,
    studentId: value,
    email: value,
    mobile: value,
    route: value,
    slot: value,
    months: value,
    password: value,
    confirmPassword: value,
    terms: value,
  };
}

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Touched>(makeTouched(false));
  const [showPassword, setShowPassword] = useState(false);
  const [application, setApplication] = useState<Application | null>(null);

  // Bonus: show the last saved application when the page reloads
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setApplication(JSON.parse(saved));
  }, []);

  // Recalculated on every render, so errors update live while typing
  const errors = validate(values);
  const hasErrors = Object.keys(errors).length > 0;
  const visibleErrorCount = allFields.filter((f) => touched[f] && errors[f]).length;

  function handleChange(name: string, value: string | boolean) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(name: string) {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(makeTouched(true));

    if (Object.keys(validate(values)).length > 0) return;

    const saved: Application = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: Number(values.months),
    };
    setApplication(saved);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }

  function handleReset() {
    setValues(initialValues);
    setTouched(makeTouched(false));
    setShowPassword(false);
    setApplication(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  // Props shared by every FormField
  const fieldProps = (name: keyof FormValues) => ({
    name,
    error: errors[name],
    touched: touched[name],
    onChange: handleChange,
    onBlur: handleBlur,
  });

  const toggleButton = (
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="text-sm font-medium text-blue-600 hover:underline"
    >
      {showPassword ? "Hide" : "Show"}
    </button>
  );

  if (application) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <PassCard {...application} onReset={handleReset} />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-gray-900">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lg sm:p-8"
      >
        <h1 className="mb-6 text-2xl font-bold">AIUB Transport Pass Application</h1>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            {...fieldProps("fullName")}
            label="Full Name"
            value={values.fullName}
            placeholder="Md Emdadul Haque Nahid"
          />
          <FormField
            {...fieldProps("studentId")}
            label="Student ID"
            value={values.studentId}
            placeholder="23-51234-1"
          />
          <FormField
            {...fieldProps("email")}
            label="AIUB Email"
            type="email"
            value={values.email}
            placeholder="name@student.aiub.edu"
          />
          <FormField
            {...fieldProps("mobile")}
            label="Mobile"
            type="tel"
            value={values.mobile}
            placeholder="01712345678"
          />
          <FormField
            {...fieldProps("route")}
            label="Route"
            value={values.route}
            options={ROUTES}
            placeholder="Select a route"
          />
          <FormField
            {...fieldProps("months")}
            label="Months (1 to 6)"
            type="number"
            value={values.months}
            placeholder="3"
          />

          {/* Pickup slot: radio buttons */}
          <div className="md:col-span-2">
            <p className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</p>
            <div className="flex flex-wrap gap-6">
              {SLOTS.map((slot) => (
                <label key={slot} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="slot"
                    value={slot}
                    checked={values.slot === slot}
                    onChange={() => handleChange("slot", slot)}
                    onBlur={() => handleBlur("slot")}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {slot}
                </label>
              ))}
            </div>
            {touched.slot && errors.slot && (
              <p className="mt-1 text-sm text-red-600">{errors.slot}</p>
            )}
          </div>

          <div>
            <FormField
              {...fieldProps("password")}
              label="Password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              extra={toggleButton}
            />
            <StrengthMeter password={values.password} />
          </div>
          <FormField
            {...fieldProps("confirmPassword")}
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            value={values.confirmPassword}
          />

          {/* Terms: checkbox */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.terms}
                onChange={(e) => handleChange("terms", e.target.checked)}
                onBlur={() => handleBlur("terms")}
                className="h-4 w-4 accent-blue-600"
              />
              I accept the transport rules
            </label>
            {touched.terms && errors.terms && (
              <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
            )}
          </div>
        </div>

        <div className="mt-6">
          {visibleErrorCount > 0 && (
            <p className="mb-2 text-sm font-medium text-orange-600">
              {visibleErrorCount} {visibleErrorCount === 1 ? "field needs" : "fields need"} attention
            </p>
          )}
          <button
            type="submit"
            disabled={hasErrors}
            className={
              hasErrors
                ? "w-full cursor-not-allowed rounded-md bg-gray-400 px-4 py-2 font-semibold text-white"
                : "w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            }
          >
            Apply
          </button>
        </div>
      </form>
    </main>
  );
}