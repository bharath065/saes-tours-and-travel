import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { Compass, UserPlus } from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const registerSchema = z
  .object({
    firstName: z.string().trim().min(2, 'First name required'),
    lastName: z.string().trim().min(1, 'Last name required'),
    email: z.string().trim().email('Valid email required'),
    mobile: z.string().trim().regex(/^\d{7,15}$/, 'Valid mobile number required'),
    password: z.string().min(6, 'Minimum 6 characters'),
    confirmPassword: z.string(),
    terms: z.boolean().refine((v) => v === true, 'Please accept demo terms'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const registerDemo = useAuthStore((s) => s.registerDemo);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    registerDemo({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: `+91 ${data.mobile}`,
    });
    setLoading(false);
    toast.success('Demo profile created locally in browser storage.');
    navigate('/dashboard');
  };

  const inputCls =
    'w-full rounded-2xl border border-ivory/15 bg-midnight px-4 py-2.5 text-sm text-ivory placeholder:text-muted-grey focus:border-gold focus:outline-none';
  const errCls = 'mt-1 text-xs text-rose-400';

  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian px-4 py-24 text-ivory">
      <SEO title="Customer Demo Registration" path="/auth/register" />

      <div className="w-full max-w-lg rounded-3xl border border-ivory/12 bg-cinema-card p-7 shadow-cinema sm:p-9">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-gold">
            <Compass className="h-6 w-6" />
            <span className="font-display text-2xl font-bold tracking-widest text-ivory">SAES</span>
          </Link>
          <div className="mt-3">
            <Badge variant="amber">Demo Account Registration</Badge>
          </div>
          <h1 className="mt-3 font-display text-3xl uppercase text-ivory">Create Traveller Account</h1>
          <p className="mt-1 text-xs text-muted-grey">
            Stores your entered name, email, and mobile locally in `saes-user` for this demo session.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-fn" className="mb-1 block font-tech text-[10px] text-gold">
                First Name *
              </label>
              <input id="reg-fn" type="text" className={inputCls} {...register('firstName')} />
              {errors.firstName && <p className={errCls}>{errors.firstName.message}</p>}
            </div>
            <div>
              <label htmlFor="reg-ln" className="mb-1 block font-tech text-[10px] text-gold">
                Last Name *
              </label>
              <input id="reg-ln" type="text" className={inputCls} {...register('lastName')} />
              {errors.lastName && <p className={errCls}>{errors.lastName.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1 block font-tech text-[10px] text-gold">
              Email *
            </label>
            <input id="reg-email" type="email" className={inputCls} {...register('email')} />
            {errors.email && <p className={errCls}>{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="reg-mob" className="mb-1 block font-tech text-[10px] text-gold">
              Mobile Number *
            </label>
            <div className="flex gap-2">
              <span className="flex items-center rounded-2xl border border-ivory/15 bg-midnight px-3 text-xs text-gold">
                +91
              </span>
              <input id="reg-mob" type="tel" className={inputCls} {...register('mobile')} />
            </div>
            {errors.mobile && <p className={errCls}>{errors.mobile.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-pw" className="mb-1 block font-tech text-[10px] text-gold">
                Password *
              </label>
              <input id="reg-pw" type="password" className={inputCls} {...register('password')} />
              {errors.password && <p className={errCls}>{errors.password.message}</p>}
            </div>
            <div>
              <label htmlFor="reg-cpw" className="mb-1 block font-tech text-[10px] text-gold">
                Confirm Password *
              </label>
              <input id="reg-cpw" type="password" className={inputCls} {...register('confirmPassword')} />
              {errors.confirmPassword && <p className={errCls}>{errors.confirmPassword.message}</p>}
            </div>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-mist">
              <input type="checkbox" className="mt-0.5 accent-gold" {...register('terms')} />
              <span>
                I understand this is a frontend demo and accept the{' '}
                <Link to="/terms" className="text-gold underline">
                  Terms template
                </Link>
                .
              </span>
            </label>
            {errors.terms && <p className={errCls}>{errors.terms.message}</p>}
          </div>

          <Button type="submit" size="lg" loading={loading} className="w-full" icon={<UserPlus className="h-4 w-4" />}>
            Register Demo Account
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-mist">
          Already have a demo account?{' '}
          <Link to="/auth/login" className="font-semibold text-gold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
