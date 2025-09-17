import React from 'react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface InputOtpProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

const InputOtp = ({ value, onChange, disabled }: InputOtpProps) => {
  return (
    <InputOTP
      value={value}
      onChange={onChange}
      disabled={disabled}
      maxLength={6}
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
};

export default InputOtp;