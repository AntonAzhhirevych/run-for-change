import { createForm } from '@modular-forms/solid';
import { z } from 'zod';
import Button from '../button';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^[\d\s\-\(\)]*$/, 'Please enter a valid phone number').optional().or(z.literal('')),
  eventType: z.enum(['runner', 'volunteer', 'donor', 'spectator'], {
    errorMap: () => ({ message: 'Please select a participation type' }),
  }),
  comments: z.string().optional(),
  newsletter: z.boolean().default(false),
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const [, { Form, Field }] = createForm<RegisterForm>({
    validateOn: 'blur',
    revalidateOn: 'input',
  });

  const handleSubmit = async (values: RegisterForm) => {
    try {
      // Validate with Zod
      const result = registerSchema.safeParse(values);
      if (!result.success) {
        console.error('Validation errors:', result.error);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log('Form submitted:', result.data);
      
      // Close modal after success
      setTimeout(() => {
        const modal = document.getElementById('register-modal');
        if (modal) {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          document.body.style.overflow = '';

        }
      }, 1500);
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  const validateField = (name: keyof RegisterForm, value: any): string => {
    const fieldSchema = registerSchema.shape[name];
    if (!fieldSchema) return '';
    
    const result = fieldSchema.safeParse(value);
    if (!result.success) {
      return result.error.errors[0]?.message || '';
    }
    return '';
  };

  return (
    <Form
      onSubmit={handleSubmit}
      class="flex flex-col gap-6"
    >
      <Field
        name="name"
        validate={(value) => validateField('name', value)}
      >
        {(field, props) => (
          <div class="flex flex-col gap-2">
            <label for={props.name} class="text-sm font-semibold uppercase tracking-wider text-white">
              Full Name *
            </label>
            <input
              {...props}
              type="text"
              value={field.value || ''}
              onInput={(e) => {
                props.onInput?.(e);
              }}
              class={`w-full px-4 py-3 rounded-xl border-2 bg-neutral-800 text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                field.error
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-neutral-700 focus:border-primary-500'
              }`}
              placeholder="John Doe"
            />
            {field.error && (
              <p class="text-sm text-red-500">{field.error}</p>
            )}
          </div>
        )}
      </Field>

      <Field
        name="email"
        validate={(value) => validateField('email', value)}
      >
        {(field, props) => (
          <div class="flex flex-col gap-2">
            <label for={props.name} class="text-sm font-semibold uppercase tracking-wider text-white">
              Email Address *
            </label>
            <input
              {...props}
              type="email"
              value={field.value || ''}
              onInput={(e) => {
                props.onInput?.(e);
              }}
              class={`w-full px-4 py-3 rounded-xl border-2 bg-neutral-800 text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                field.error
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-neutral-700 focus:border-primary-500'
              }`}
              placeholder="john@example.com"
            />
            {field.error && (
              <p class="text-sm text-red-500">{field.error}</p>
            )}
          </div>
        )}
      </Field>

      <Field
        name="phone"
        validate={(value) => {
          if (!value) return '';
          return validateField('phone', value);
        }}
      >
        {(field, props) => (
          <div class="flex flex-col gap-2">
            <label for={props.name} class="text-sm font-semibold uppercase tracking-wider text-white">
              Phone Number
            </label>
            <input
              {...props}
              type="tel"
              value={field.value || ''}
              onInput={(e) => {
                props.onInput?.(e);
              }}
              class={`w-full px-4 py-3 rounded-xl border-2 bg-neutral-800 text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                field.error
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-neutral-700 focus:border-primary-500'
              }`}
              placeholder="(555) 123-4567"
            />
            {field.error && (
              <p class="text-sm text-red-500">{field.error}</p>
            )}
          </div>
        )}
      </Field>

      <Field
        name="eventType"
        validate={(value) => validateField('eventType', value)}
      >
        {(field, props) => (
          <div class="flex flex-col gap-2">
            <label for={props.name} class="text-sm font-semibold uppercase tracking-wider text-white">
              Participation Type *
            </label>
            <select
              {...props}
              value={field.value || ''}
              onChange={(e) => {
                props.onChange?.(e);
              }}
              class={`w-full px-4 py-3 rounded-xl border-2 bg-neutral-800 text-white focus:outline-none transition-colors ${
                field.error
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-neutral-700 focus:border-primary-500'
              }`}
            >
              <option value="">Select an option</option>
              <option value="runner">Runner</option>
              <option value="volunteer">Volunteer</option>
              <option value="donor">Donor</option>
              <option value="spectator">Spectator</option>
            </select>
            {field.error && (
              <p class="text-sm text-red-500">{field.error}</p>
            )}
          </div>
        )}
      </Field>

      <Field name="comments">
        {(field, props) => (
          <div class="flex flex-col gap-2">
            <label for={props.name} class="text-sm font-semibold uppercase tracking-wider text-white">
              Additional Comments (Optional)
            </label>
            <textarea
              {...props}
              rows="4"
              value={field.value || ''}
              onInput={(e) => {
                props.onInput?.(e);
              }}
              class="w-full px-4 py-3 rounded-xl border-2 border-neutral-700 bg-neutral-800 text-white placeholder-neutral-500 focus:border-primary-500 focus:outline-none transition-colors resize-none"
              placeholder="Any additional information you'd like to share..."
            ></textarea>
          </div>
        )}
      </Field>

      <Field name="newsletter" type="boolean">
        {(field, props) => (
          <div class="flex items-start gap-2">
            <input
              {...props}
              type="checkbox"
              checked={field.value || false}
              onChange={(e) => {
                props.onChange?.(e);
              }}
              class="mt-1 w-4 h-4 text-primary-500 border-neutral-700 rounded focus:ring-primary-500 bg-neutral-800"
            />
            <label for={props.name} class="text-sm text-white">
              Subscribe to our newsletter for updates and event information
            </label>
          </div>
        )}
      </Field>

      <Button
        type="submit"
        variant="primary"
        size="md"
        
      >
       Submit Registration
      </Button>
    </Form>
  );
}
