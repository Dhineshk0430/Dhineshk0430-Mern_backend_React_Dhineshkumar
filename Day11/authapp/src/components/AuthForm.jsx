import FormInput from './FormInput'

const AuthForm = ({
  fields,
  formData,
  onChange,
  onSubmit,
  submitLabel,
  error,
  footer,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="flex flex-col gap-3">
        {fields.map((field) => (
          <FormInput
            key={field.name}
            label={field.label}
            type={field.type}
            name={field.name}
            value={formData[field.name]}
            onChange={onChange}
            placeholder={field.placeholder}
          />
        ))}
      </div>

      {error && (
        <p className="rounded bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full cursor-pointer rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        {submitLabel}
      </button>

      {footer && <div className="pt-1 text-center text-sm text-gray-600">{footer}</div>}
    </form>
  )
}

export default AuthForm
