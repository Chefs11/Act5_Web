import { Button as MuiButton } from '@mui/material';

// Botón personalizado reutilizable con soporte a Material Design
function Button({ variant = 'contained', color = 'primary', onClick, children, ...rest }) {
  return (
    <MuiButton 
      variant={variant} 
      color={color} 
      onClick={onClick}
      {...rest}
    >
      {children}
    </MuiButton>
  );
}

export default Button;
