import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
};

export const FormField = (props: FormFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={props.id}>
        {props.label}{props.required && " *"}
      </Label>
      <Input
        id={props.id}
        type={props.type || "text"}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        required={props.required}
        disabled={props.disabled}
      />
    </div>
  );
};

type FormSelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { readonly value: string; readonly label: string }[];
  placeholder?: string;
  disabled?: boolean;
};

export const FormSelect = (props: FormSelectProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={props.id}>
        {props.label}
      </Label>
      <Select value={props.value} onValueChange={props.onChange} disabled={props.disabled}>
        <SelectTrigger>
          <SelectValue placeholder={props.placeholder} />
        </SelectTrigger>
        <SelectContent>
          {props.options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

type FormTextareaProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  disabled?: boolean;
};

export const FormTextarea = (props: FormTextareaProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={props.id}>
        {props.label}
      </Label>
      <Textarea
        id={props.id}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        rows={props.rows || 3}
        placeholder={props.placeholder}
        disabled={props.disabled}
      />
    </div>
  );
};

type ContactFieldsProps = {
  email: string;
  phone: string;
  website: string;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onWebsiteChange: (value: string) => void;
};

export const ContactFields = (props: ContactFieldsProps) => {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="contactEmail"
          label="Contact Email"
          type="email"
          value={props.email}
          onChange={props.onEmailChange}
        />
        <FormField
          id="contactPhone"
          label="Contact Phone"
          value={props.phone}
          onChange={props.onPhoneChange}
        />
      </div>
      <FormField
        id="website"
        label="Website"
        value={props.website}
        onChange={props.onWebsiteChange}
        placeholder="https://example.com"
      />
    </>
  );
};
