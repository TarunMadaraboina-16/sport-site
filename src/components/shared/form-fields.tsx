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
};

export const FormField = (props: FormFieldProps) => {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={props.id} className="text-right">
        {props.label}{props.required && " *"}
      </Label>
      <Input
        id={props.id}
        type={props.type || "text"}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className="col-span-3"
        placeholder={props.placeholder}
        required={props.required}
      />
    </div>
  );
};

type FormSelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
};

export const FormSelect = (props: FormSelectProps) => {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={props.id} className="text-right">
        {props.label}
      </Label>
      <Select value={props.value} onValueChange={props.onChange}>
        <SelectTrigger className="col-span-3">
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
};

export const FormTextarea = (props: FormTextareaProps) => {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={props.id} className="text-right">
        {props.label}
      </Label>
      <Textarea
        id={props.id}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className="col-span-3"
        rows={props.rows || 3}
        placeholder={props.placeholder}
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
