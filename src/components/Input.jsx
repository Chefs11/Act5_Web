import { TextField } from '@mui/material';

// Campo de entrada personalizado para formularios con Material Design
function Input({ type = "text", placeholder, value, onChange, required = false, fullWidth = true, ...rest }) {
    return (
        <TextField
            fullWidth={fullWidth}
            label={placeholder}
            value={value}
            onChange={onChange}
            type={type}
            margin="normal"
            required={required}
            {...rest}
        />
    );
}

export default Input;
