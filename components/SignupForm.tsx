import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from '@/components/ui/use-toast';

const signupSchema = z.object({
  email: z.string().email('Please enter a valid work email'),
});

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: '',
    },
  });

  async function onSubmit(data) {
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({ title: 'Thank you for signing up!' });
        reset();
      } else {
        throw new Error('Failed to subscribe');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Signup failed. Please try again later.',
        variant: 'destructive',
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto">
      <label htmlFor="email" className="block mb-2 font-medium">
        Work Email Address
      </label>
      <input
        type="email"
        id="email"
        placeholder="yourname@company.com"
        {...register('email')}
        aria-invalid={errors.email ? 'true' : 'false'}
        className={`w-full rounded border p-3 focus:outline-none focus:ring-2 focus:ring-blue-600 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
      />
      {errors.email && <p role="alert" className="mt-1 text-sm text-red-600">{errors.email.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 w-full rounded bg-blue-600 px-4 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? 'Signing up...' : 'Sign Up'}
      </button>
    </form>
  );
}
