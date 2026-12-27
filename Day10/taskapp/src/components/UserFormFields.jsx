import FormInput from './FormInput'
import { USER_INPUT_FIELDS } from '../constants/userFields'

const UserFormFields = ({ userData, onChange }) => {
  return (
    <div className="flex flex-col gap-3">
      {USER_INPUT_FIELDS.map((field) => (
        <FormInput
          key={field.name}
          label={field.label}
          type={field.type}
          name={field.name}
          value={userData[field.name]}
          onChange={onChange}
          placeholder={field.placeholder}
        />
      ))}
    </div>
  )
}

export default UserFormFields
