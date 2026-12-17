import { getFieldIds } from '../lib/stepper.js';
import { useFormStore } from '../store/useFormStore.js';

/**
 * Connects a declarative field config object to the Zustand store and builds
 * shared ARIA & wrapper props so presentational controls never duplicate wiring.
 */
export function useField(field) {
  const value = useFormStore((state) => state.values[field.name]);
  const error = useFormStore((state) => state.errors[field.name]);
  const setFieldValue = useFormStore((state) => state.setFieldValue);
  const touchField = useFormStore((state) => state.touchField);

  const ids = getFieldIds(field);
  const hasError = Boolean(error);
  const required = Boolean(field.required);
  const describedBy = [field.hint && ids.hintId, hasError && ids.errorId].filter(Boolean).join(' ') || undefined;

  const onChange = (event) => {
    const nextValue = field.type === 'checkbox' ? event.target.checked : event.target.value;
    setFieldValue(field.name, nextValue);
  };
  const onBlur = () => touchField(field.name);

  return {
    type: field.type,
    value,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    inputMode: field.inputMode,
    wrapperProps: {
      id: ids.inputId,
      label: field.label,
      required,
      hint: field.hint,
      hintId: ids.hintId,
      error,
      errorId: ids.errorId,
    },
    inputProps: {
      id: ids.inputId,
      name: field.name,
      required,
      'aria-invalid': hasError,
      'aria-describedby': describedBy,
      onChange,
      onBlur,
    },
    options: field.options?.map((option) => ({
      ...option,
      id: `field-${field.name}-${option.value}`,
      checked: option.value === value,
    })),
  };
}
