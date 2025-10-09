{
  "content": "import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { Button, Input, Card, Alert } from '@/components/ui';
import { registerUser } from '@/features/user-management';

/**
 * @typedef {Object} FormData
 * @property {string} email - User's email
 * @property {string} password - User's password
 */

/**
 * User Registration Page
 * @returns {JSX.Element} The rendered page
 */
export default function Register() {
  const { data: session } = useSession();
  const router = useRouter();
  const [error, setError] = useState(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  // Redirect to dashboard if user is already logged in
  useEffect(() => {
    if (session) {
      router.push('/dashboard');
    }
  }, [session]);

  /**
   * Handle form submission
   * @param {FormData} data - Form data
   */
  const onSubmit = async (data: FormData) => {
    try {
      await registerUser(data);
      router.push('/verify-email');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <Card className='w-full max-w-md'>
        <h2 className='text-2xl font-bold text-center'>Register</h2>
        {error && <Alert variant='error'>{error}</Alert>}
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
          <Input
            label='Email'
            {...register('email', { required: 'Email is required' })}
            error={errors.email?.message}
            required
          />
          <Input
            label='Password'
            type='password'
            {...register('password', { required: 'Password is required' })}
            error={errors.password?.message}
            required
          />
          <Button type='submit' variant='primary' className='w-full'>Register</Button>
        </form>
      </Card>
    </div>
  );
}",
  "preview": "null",
  "mockup": "null"
}