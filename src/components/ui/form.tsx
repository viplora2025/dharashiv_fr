// components/ui/form.tsx
import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
  FormProvider as RHFFormProvider,
  useFormContext,
} from "react-hook-form";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

/* ----------------------------------------
   VARIANT TYPES
---------------------------------------- */
type Layout = "vertical" | "horizontal" | "inline" | "stacked";
type Size = "sm" | "md" | "lg" | "xl";
type Appearance = "default" | "bordered" | "filled" | "ghost";
type LabelStyle = "subtle" | "bold" | "floating" | "required-star";
type ControlAppearance = "rounded" | "sharp" | "shadow" | "no-shadow";

export type FormVariants = {
  layout?: Layout;
  size?: Size;
  appearance?: Appearance;
  labelStyle?: LabelStyle;
  controlAppearance?: ControlAppearance;
  validationStyle?: "underline" | "border" | "outline";
};

const defaultFormVariants: Required<FormVariants> = {
  layout: "vertical",
  size: "md",
  appearance: "default",
  labelStyle: "subtle",
  controlAppearance: "rounded",
  validationStyle: "border",
};

/* ----------------------------------------
   CONTEXTS
---------------------------------------- */

const FormVariantContext = React.createContext<Required<FormVariants>>(defaultFormVariants);
const FormItemVariantContext = React.createContext<Required<FormVariants> | undefined>(undefined);

/* ----------------------------------------
   TAILWIND VARIANTS
---------------------------------------- */

const formItemVariants = cva("w-full flex gap-2", {
  variants: { layout: { vertical: "flex-col", horizontal: "flex-row items-center", inline: "flex-row items-center gap-3", stacked: "flex-col" },
              size: { sm: "text-sm", md: "text-base", lg: "text-lg", xl: "text-xl" } },
  defaultVariants: { layout: "vertical", size: "md" },
});

const formLabelVariants = cva("block", {
  variants: {
    labelStyle: {
      subtle: "text-sm text-muted-foreground",
      bold: "font-semibold",
      "required-star": "after:content-['*'] after:text-red-500 ml-1",
      floating: "peer-focus:-translate-y-4 peer-focus:scale-90 transition"
    },
    size: { sm: "text-sm", md: "text-base", lg: "text-lg", xl: "text-xl" },
  },
  defaultVariants: { labelStyle: "subtle", size: "md" },
});

const formControlVariants = cva("peer w-full", {
  variants: {
    appearance: {
      default: "",
      bordered: "border px-3 py-2 rounded-md",
      filled: "bg-muted/30 px-3 py-2 rounded-md",
      ghost: "border-b focus:outline-none",
    },
    controlAppearance: {
      rounded: "rounded-md",
      sharp: "rounded-none",
      shadow: "shadow-sm",
      "no-shadow": "",
    },
    size: { sm: "py-1 text-sm", md: "py-2", lg: "py-3 text-lg", xl: "py-4 text-xl" },
    validationStyle: { underline: "border-b", border: "border", outline: "outline-none focus:ring-2" },
  },
});

/* ----------------------------------------
   FORM WRAPPER — FIXED
---------------------------------------- */

type FormProps = {
  methods: any;
  onSubmit?: (values: any) => void;
  variants?: FormVariants;
  className?: string;
  children?: React.ReactNode;   // FIXED HERE 🚀
} & React.FormHTMLAttributes<HTMLFormElement>;

export const Form = ({ methods, onSubmit, className, variants, children, ...props }: FormProps) => {
  const finalVars = { ...defaultFormVariants, ...(variants ?? {}) };

  return (
    <RHFFormProvider {...methods}>
      <FormVariantContext.Provider value={finalVars}>
        <form
          className={cn("w-full", className)}
          onSubmit={methods.handleSubmit((data:any)=>onSubmit?.(data))}
          {...props}
        >
          {children}
        </form>
      </FormVariantContext.Provider>
    </RHFFormProvider>
  );
};

/* ----------------------------------------
   FORM FIELD WRAPPER
---------------------------------------- */

const FormFieldContext = React.createContext<{name:string}|null>(null);

export const FormField = <T extends FieldValues, N extends FieldPath<T>>(
  props: ControllerProps<T,N>
)=>(
  <FormFieldContext.Provider value={{name: props.name}}>
    <Controller {...props}/>
  </FormFieldContext.Provider>
);

/* ----------------------------------------
   ITEM + INSTANCE CONTEXT
---------------------------------------- */

const FormItemContext = React.createContext<{id:string}>({id:""});

export const FormItem = React.forwardRef<HTMLDivElement, {variants?:Partial<FormVariants>} & React.HTMLAttributes<HTMLDivElement>>(
({ children,variants,className,...props },ref)=>{
  const global=React.useContext(FormVariantContext);
  const merged={...global,...(variants??{})};
  return(
    <FormItemContext.Provider value={{id:React.useId()}}>
      <FormItemVariantContext.Provider value={merged}>
        <div ref={ref} className={cn(formItemVariants({size:merged.size,layout:merged.layout}),className)} {...props}>
          {children}
        </div>
      </FormItemVariantContext.Provider>
    </FormItemContext.Provider>
  );
});

/* ----------------------------------------
   useFormField
---------------------------------------- */

export const useFormField = () => {
  const field=React.useContext(FormFieldContext)!;
  const item=React.useContext(FormItemContext);
  const {getFieldState,formState}=useFormContext();

  const state=getFieldState(field.name,formState);
  const id=item.id;

  return{
    name:field.name,
    error:state.error,
    formItemId:id,
    formDescriptionId:`${id}-description`,
    formMessageId:`${id}-message`,
  };
};

/* ----------------------------------------
   LABEL
---------------------------------------- */

export const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({className,...props},ref)=>{
  const field=useFormField();
  const vars=React.useContext(FormItemVariantContext)!;

  return(
    <Label ref={ref} htmlFor={field.formItemId}
      className={cn(formLabelVariants({labelStyle:vars.labelStyle,size:vars.size}),
        field.error && "text-red-500",className)}
      {...props}/>
  );
});

/* ----------------------------------------
   CONTROL WITH asChild SUPPORT
---------------------------------------- */

export const FormControl = React.forwardRef<any, {asChild?:boolean} & React.HTMLAttributes<any>>(
({asChild,className,...props},ref)=>{
  const vars=React.useContext(FormItemVariantContext)!;
  const field=useFormField();
  const Comp = asChild ? Slot : "input";

  return(
    <Comp
      ref={ref}
      id={field.formItemId}
      aria-invalid={!!field.error}
      aria-describedby={`${field.formDescriptionId} ${field.formMessageId}`}
      className={cn(formControlVariants(vars),className)}
      {...props}
    />
  );
});

/* ----------------------------------------
   DESCRIPTION + MESSAGE
---------------------------------------- */

export const FormDescription = ({className,...props}:React.HTMLAttributes<HTMLParagraphElement>)=>{
  const field=useFormField();
  return <p id={field.formDescriptionId} className={cn("text-xs text-muted-foreground",className)} {...props}/>;
};

export const FormMessage = ({className}:React.HTMLAttributes<HTMLParagraphElement>)=>{
  const field=useFormField();
  if(!field.error?.message) return null;
  return <p id={field.formMessageId} className={cn("text-xs text-red-500 mt-1",className)}>{field.error.message}</p>;
};

/* EXPORTS */
export { FormItem as FormItemRoot };
