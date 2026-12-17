import { getDescribedBy, getFieldIds, getOptionId } from '../lib/ids.js';
import { getFieldRenderer } from '../registry/fieldRegistry.js';
import { useFormStore } from '../store/useFormStore.js';

/**
 * Binds one config field to the store and produces the complete, uniform prop
 * contract every presentational field component accepts. This is the ONLY
 * place that reads/writes field values, so no field component duplicates it.
 */
export function useField(field) {
  const value = useFormStore((state) => state.values[field.name]);
  const error = useFormStore((state) => state.errors[field.name]);
  const setFieldValue = useFormStore((state) => state.setFieldValue);
  const touchField = useFormStore((state) => state.touchField);

  const ids = getFieldIds(field);
  const { getEventValue } = getFieldRenderer(field.type);
  const hasError = Boolean(error);

  return {
    id: ids.inputId,
    name: field.name,
    type: field.type,
    label: field.label,
    hint: field.hint,
    hintId: ids.hintId,
    error,
    errorId: ids.errorId,
    required: Boolean(field.required),
    invalid: hasError,
    describedBy: getDescribedBy(ids, { hasHint: Boolean(field.hint), hasError }),
    autoComplete: field.autoComplete,
    inputMode: field.inputMode,
    placeholder: field.placeholder,
    value,
    options: field.options?.map((option) => ({
      ...option,
      id: getOptionId(field, option.value),
      checked: option.value === value,
    })),
    onChange: (event) => setFieldValue(field.name, getEventValue(event)),
    onBlur: () => touchField(field.name),
  };
}
