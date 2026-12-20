
import { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import type {
  FieldValues,
  FieldPath,
  UseFormRegister,
  FieldError,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./FormField.css";

interface Option {
  label: string;
  value: string;
}

interface FormFieldProps<TFieldValues extends FieldValues = FieldValues> {
  label: string;
  name: FieldPath<TFieldValues>;
  placeholder?: string;
  register?: UseFormRegister<TFieldValues>;
  error?: FieldError;
  successMessage?: string;
  type?: "text" | "email" | "phone" | "select" | "date";
  required?: boolean;
  options?: Option[];
  value?: string | null;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  isRTL?: boolean;
  touched?: boolean;
}

const FormField = <TFieldValues extends FieldValues = FieldValues>({
  label,
  placeholder,
  register,
  name,
  error,
  successMessage,
  type = "text",
  required = false,
  options,
  value,
  onChange,
  onBlur,
  isRTL = false,
  touched = false,
}: FormFieldProps<TFieldValues>) => {
  const { t } = useTranslation();

  const showError = Boolean(error && touched);
  const isBloodType = name === "bloodType";

  const [showSuccess, setShowSuccess] = useState(false);

  const isValidAndTouched =
    !showError && touched && Boolean(value?.toString().trim());

  // Show success message temporarily when input is valid and touched.
  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowSuccess(isValidAndTouched);
    }, 0);

    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    if (isValidAndTouched) {
      hideTimer = setTimeout(() => {
        setShowSuccess(false);
      }, 4000);
    }

    return () => {
      clearTimeout(showTimer);

      if (hideTimer) {
        clearTimeout(hideTimer);
      }
    };
  }, [value, touched, showError, isValidAndTouched]);

  // Compose dynamic className for input based on error, success, and RTL/LTR.
  const inputClass = `
    form-input
    ${showError ? "error-border" : ""}
    ${showSuccess && isValidAndTouched ? "success-border" : ""}
    ${isRTL ? "rtl-input" : "ltr-input"}
  `;

  return (
    <div className={`form-field-wrapper ${isRTL ? "rtl" : "ltr"}`}>
      {/* Field label */}
      <label className={required ? "required" : ""}>{label}</label>

      <div className="field-wrapper">
        {/* ===== Phone Input ===== */}
        {type === "phone" ? (
          <PhoneInput
            country="ae"
            value={value || ""}
            onChange={onChange || (() => {})}
            onBlur={onBlur}
            inputProps={{
              name,
              dir: isRTL ? "rtl" : "ltr",
              autoComplete: "off",
            }}
            placeholder={placeholder}
            containerClass="phone-container"
            inputClass={inputClass}
            buttonClass="flag-dropdown"
            specialLabel=""
          />
        ) : type === "select" && options ? (
          /* ===== Select Input ===== */
          <select
            value={value || ""}
            onChange={(e) => onChange && onChange(e.target.value)}
            onBlur={onBlur}
            className={inputClass}
            dir={isRTL ? "rtl" : "ltr"}
          >
            {/* Placeholder option */}
            <option value="" disabled>
              {placeholder}
            </option>

            {/* Render options dynamically */}
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                dir={isBloodType ? "ltr" : undefined}
              >
                {opt.label}
              </option>
            ))}
          </select>
        ) : type === "date" ? (
          /* ===== Date Picker ===== */
          <DatePicker
            selected={value ? new Date(value) : null}
            onChange={(date: Date | null) =>
              onChange &&
              onChange(date ? date.toISOString().split("T")[0] : "")
            }
            onBlur={onBlur}
            placeholderText={placeholder || "YYYY-MM-DD"}
            className={inputClass}
            dateFormat="yyyy-MM-dd"
            wrapperClassName="datepicker-wrapper"
            calendarClassName="datepicker-calendar"
          />
        ) : (
          /* ===== Default Input (text, email, etc.) ===== */
          <input
            {...(register ? register(name) : {})}
            type={type}
            placeholder={placeholder}
            className={inputClass}
            dir={isRTL ? "rtl" : "ltr"}
          />
        )}

        {/* ===== Error / Success Messages ===== */}
        <div className="field-message">
          {showError && (
            <div className="error">{t(error?.message || "")}</div>
          )}

          {showSuccess && isValidAndTouched && successMessage && (
            <div className="success">{t(successMessage)}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormField;