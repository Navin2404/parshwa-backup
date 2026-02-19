'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

interface InputOTPProps {
  maxLength: number;
  value: string;
  onChange: (value: string) => void;
  children?: React.ReactNode;
  className?: string;
}

const InputOTPContext = React.createContext<{
  slots: string[];
  maxLength: number;
}>({ slots: [], maxLength: 4 });

function InputOTP({ maxLength, value, onChange, children, className }: InputOTPProps) {
  const slots = Array.from({ length: maxLength }, (_, i) => value[i] || '');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !slots[index] && index > 0) {
      const inputs = e.currentTarget.parentElement?.querySelectorAll('input');
      inputs?.[index - 1]?.focus();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const char = e.target.value.replace(/[^0-9]/g, '').slice(-1);
    const newValue = slots.map((s, i) => (i === index ? char : s)).join('');
    onChange(newValue);
    if (char && index < maxLength - 1) {
      const inputs = e.currentTarget.parentElement?.querySelectorAll('input');
      inputs?.[index + 1]?.focus();
    }
  };

  return (
    <InputOTPContext.Provider value={{ slots, maxLength }}>
      <div className={cn('flex items-center gap-2', className)} data-slots={slots}>
        {React.Children.map(children, (child) =>
          React.isValidElement(child)
            ? React.cloneElement(child as React.ReactElement<any>, {
                slots,
                handleChange,
                handleKeyDown,
              })
            : child,
        )}
      </div>
    </InputOTPContext.Provider>
  );
}

interface InputOTPGroupProps {
  children?: React.ReactNode;
  className?: string;
  slots?: string[];
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void;
  handleKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
}

function InputOTPGroup({ children, className, slots, handleChange, handleKeyDown }: InputOTPGroupProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {React.Children.map(children, (child, idx) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<any>, {
              value: slots?.[idx] || '',
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => handleChange?.(e, idx),
              onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown?.(e, idx),
            })
          : child,
      )}
    </div>
  );
}

interface InputOTPSlotProps {
  index: number;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

function InputOTPSlot({ index, value, onChange, onKeyDown, className }: InputOTPSlotProps) {
  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={1}
      value={value || ''}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className={cn(
        'w-10 h-10 text-center text-lg font-bold border-2 border-gray-300 rounded-md focus:border-blue-500 focus:outline-none',
        className,
      )}
    />
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot };
