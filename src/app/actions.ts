'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getDecision } from '@/ai/flows/decision-guide-flow';
import type { DecisionGuideInput, DecisionGuideOutput } from '@/ai/flows/decision-guide-flow';


const ContactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  organisationName: z.string().min(2, { message: 'Organisation name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  service: z.string({ required_error: 'Please select a service.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export type ContactFormState = {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    organisationName?: string[];
    email?: string[];
    service?: string[];
    message?: string[];
  };
};

export async function submitContactForm(
  data: z.infer<typeof ContactFormSchema>
): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please check your input.',
    };
  }

  const { name, organisationName, email, service, message } = validatedFields.data;

  try {
    await addDoc(collection(db, 'contacts'), {
      name,
      organisationName,
      email,
      service,
      message,
      submittedAt: serverTimestamp(),
    });

    return {
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
    };
  } catch (e) {
    console.error('Error submitting form:', e);
    return {
      success: false,
      message: 'Something went wrong. Please try again later.',
    };
  }
}

export async function getGccRecommendation(
  data: DecisionGuideInput
): Promise<DecisionGuideOutput> {
  try {
    const recommendation = await getDecision(data);
    return recommendation;
  } catch (e) {
    console.error('Error getting recommendation:', e);
    return {
        model: 'Error',
        recommendation: 'Could not process the recommendation. Please try again later.',
    };
  }
}
