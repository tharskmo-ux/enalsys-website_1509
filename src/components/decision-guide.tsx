'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { getGccRecommendation } from '@/app/actions';
import type { DecisionGuideOutput } from '@/ai/flows/decision-guide-flow';

const questions = [
  {
    name: 'ipControl',
    label: 'Do you need tight control of data and IP?',
    options: ['Yes', 'No'],
  },
  {
    name: 'speed',
    label: 'Is rapid setup more important than full ownership?',
    options: ['Yes', 'No'],
  },
  {
    name: 'newMarkets',
    label: 'Are you entering a new or regulated geography?',
    options: ['Yes', 'No'],
  },
  {
    name: 'legacyOps',
    label: 'Do you need to consolidate or modernize existing operations?',
    options: ['Yes', 'No'],
  },
  {
    name: 'riskAppetite',
    label: 'Do you prefer fixed investments or outcome-based risk-sharing?',
    options: ['Fixed', 'Shared'],
  },
] as const;

const formSchema = z.object({
  ipControl: z.enum(['Yes', 'No']),
  speed: z.enum(['Yes', 'No']),
  newMarkets: z.enum(['Yes', 'No']),
  legacyOps: z.enum(['Yes', 'No']),
  riskAppetite: z.enum(['Fixed', 'Shared']),
});

type FormValues = z.infer<typeof formSchema>;

export function DecisionGuide() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<DecisionGuideOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    setResult(null);
    startTransition(async () => {
      const recommendation = await getGccRecommendation(data);
      setResult(recommendation);
    });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto transition-all duration-300 gradient-border-bottom-on-hover hover:-translate-y-1">
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {questions.map((q) => (
              <FormField
                key={q.name}
                control={form.control}
                name={q.name}
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base">{q.label}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6"
                      >
                        {q.options.map((option) => (
                          <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value={option} />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {option}
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Recommendation
            </Button>
          </form>
        </Form>

        {result && (
            <div className="mt-8 transition-opacity duration-500 opacity-100">
                 <Card className="bg-primary/5 border-primary/20">
                     <CardHeader>
                         <CardTitle className="gradient-text text-2xl">Our Recommendation: {result.model}</CardTitle>
                     </CardHeader>
                     <CardContent>
                         <p className="text-muted-foreground">{result.recommendation}</p>
                     </CardContent>
                 </Card>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
