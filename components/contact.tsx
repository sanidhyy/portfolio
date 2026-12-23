'use client';

import { useState } from 'react';
import Link from 'next/link';

import { motion, useReducedMotion } from 'framer-motion';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import toast from 'react-hot-toast';
import { FaPaperPlane } from 'react-icons/fa';

import { EXTRA_LINKS } from '@/constants';
import { CONTACT_RECAPTCHA_ACTION, validateContactForm } from '@/lib/contact';
import { useSectionInView } from '@/lib/hooks';

import SectionHeading from './section-heading';

const ContactForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setForm({ ...form, [name]: value });
  };

  const validateForm = (): boolean => {
    const error = validateContactForm(form);
    if (error) {
      toast.error(error);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!executeRecaptcha) {
      toast.error('reCAPTCHA is not ready. Please try again.');
      return;
    }

    setLoading(true);

    try {
      const recaptchaToken = await executeRecaptcha(CONTACT_RECAPTCHA_ACTION);

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          recaptchaToken,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        toast.error(data?.error ?? 'Something went wrong!');
        return;
      }

      toast.success('Thank You. I will get back to you as soon as possible.');
      setForm({
        name: '',
        email: '',
        message: '',
      });
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className='mt-10 flex flex-col dark:text-black' onSubmit={handleSubmit}>
      <label htmlFor='name' className='sr-only'>
        Your name
      </label>
      <input
        type='text'
        name='name'
        id='name'
        value={form.name}
        onChange={handleChange}
        disabled={loading}
        placeholder='Your name'
        className='h-14 rounded-lg borderBlack px-4 transition-all disabled:cursor-not-allowed disabled:opacity-75 dark:bg-white/80 dark:outline-hidden dark:focus:bg-white'
        required
        maxLength={200}
        autoComplete='name'
      />

      <label htmlFor='email' className='sr-only'>
        Your email
      </label>
      <input
        type='email'
        name='email'
        id='email'
        value={form.email}
        onChange={handleChange}
        disabled={loading}
        placeholder='Your email'
        className='my-4 h-14 rounded-lg borderBlack px-4 transition-all disabled:cursor-not-allowed disabled:opacity-75 dark:bg-white/80 dark:outline-hidden dark:focus:bg-white'
        required
        maxLength={100}
        autoCapitalize='off'
        autoComplete='email'
      />

      <label htmlFor='message' className='sr-only'>
        Your message
      </label>
      <textarea
        className='mb-4 h-52 rounded-lg borderBlack p-4 transition-all disabled:cursor-not-allowed disabled:opacity-75 dark:bg-white/80 dark:outline-hidden dark:focus:bg-white'
        name='message'
        id='message'
        value={form.message}
        onChange={handleChange}
        disabled={loading}
        placeholder='Your message'
        cols={30}
        rows={10}
        required
        maxLength={500}
        autoComplete='off'
      />

      <button
        type='submit'
        className='group flex h-12 w-32 items-center justify-center gap-2 self-center rounded-full bg-gray-900 text-white outline-hidden transition-all hover:bg-gray-950 disabled:scale-100 disabled:bg-gray-900/65 motion-safe:hover:scale-110 motion-safe:focus:scale-110 motion-safe:active:scale-105 dark:bg-white/10 dark:disabled:bg-white/65'
        disabled={loading}
      >
        {loading ? (
          <span className='size-5 animate-spin rounded-full border-b-2 border-white' />
        ) : (
          <>
            Submit{' '}
            <FaPaperPlane className='text-xs opacity-70 transition-all motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1' />
          </>
        )}
      </button>
      <p className='mt-3 text-xs text-gray-500 dark:text-white/60'>
        This site is protected by reCAPTCHA.
      </p>
    </form>
  );
};

const Contact = () => {
  const { ref } = useSectionInView('Contact');
  const shouldReduceMotion = useReducedMotion();

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  return (
    <motion.section
      id='contact'
      ref={ref}
      className='mb-20 w-[min(100%,38rem)] text-center sm:mb-28'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 1 }}
      viewport={{
        once: true,
      }}
    >
      <SectionHeading>My contact</SectionHeading>

      <p className='-mt-6 text-gray-700 dark:text-white/80'>
        Please contact me directly at my{' '}
        <Link className='underline hover:opacity-75' href={`mailto:${EXTRA_LINKS.email}`}>
          e-mail
        </Link>{' '}
        or through this form.
      </p>

      {siteKey ? (
        <GoogleReCaptchaProvider
          reCaptchaKey={siteKey}
          scriptProps={{
            async: false,
            defer: false,
            appendTo: 'head',
            nonce: undefined,
          }}
        >
          <ContactForm />
        </GoogleReCaptchaProvider>
      ) : (
        <p className='mt-6 text-gray-700 dark:text-white/80'>
          Contact form is currently unavailable.
        </p>
      )}
    </motion.section>
  );
};

export default Contact;
