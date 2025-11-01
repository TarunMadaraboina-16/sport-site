import { useState, useCallback } from "react";

export function useFormData<T extends Record<string, string>>(initialState: T) {
  const [formData, setFormDataState] = useState<T>(initialState);

  const updateField = useCallback((field: keyof T) => {
    return (value: string) => {
      setFormDataState(prev => ({ ...prev, [field]: value }));
    };
  }, []);

  const setField = useCallback((field: keyof T, value: string) => {
    setFormDataState(prev => ({ ...prev, [field]: value }));
  }, []);

  const resetForm = useCallback(() => {
    setFormDataState(initialState);
  }, [initialState]);

  const setFormData = useCallback((data: T | ((prev: T) => T)) => {
    if (typeof data === 'function') {
      setFormDataState(data);
    } else {
      setFormDataState(data);
    }
  }, []);

  return {
    formData,
    updateField,
    setField,
    resetForm,
    setFormData,
  };
}
