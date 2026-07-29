import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from '../../data/profile';
import { Section, SectionHeading } from '../layout/Section';
import { SocialLinks } from '../ui/SocialLinks';
import { ScrollReveal } from '../effects/ScrollReveal';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

const inputCls =
  'w-full rounded-md border border-bg-tertiary bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all duration-200 focus:border-accent/60 focus:ring-2 focus:ring-accent/20';

export function Contact() {
  const [state, setState] = useState<SubmitState>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ mode: 'onBlur' });

  const onSubmit = async (data: FormValues) => {
    setState('sending');
    try {
      // 无后端表单：接入 Web3Forms（在 .env 配置 VITE_WEB3FORMS_KEY）
      // 未配置 key 时回退为 mailto，保证功能可用
      const key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
      if (key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ access_key: key, ...data }),
        });
        if (!res.ok) throw new Error('submit failed');
      } else {
        // 回退：打开邮件客户端
        const subject = encodeURIComponent(`来自作品集网站 — ${data.name}`);
        const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
        window.location.href = `mailto:${profile.socials.email}?subject=${subject}&body=${body}`;
      }
      setState('success');
      reset();
      setTimeout(() => setState('idle'), 5000);
    } catch {
      setState('error');
      setTimeout(() => setState('idle'), 5000);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading
        index="05"
        title="Contact"
        subtitle="有想法、机会或只是想打个招呼？我的收件箱永远向你敞开"
      />

      <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* 左：表单 */}
        <ScrollReveal direction="left">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block font-mono text-xs text-text-muted">
              姓名 <span className="text-accent">*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="你的名字"
              className={inputCls}
              {...register('name', { required: '请填写姓名', minLength: { value: 2, message: '至少 2 个字符' } })}
            />
            {errors.name && <FieldError msg={errors.name.message} />}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block font-mono text-xs text-text-muted">
              Email <span className="text-accent">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={inputCls}
              {...register('email', {
                required: '请填写邮箱',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '邮箱格式不正确' },
              })}
            />
            {errors.email && <FieldError msg={errors.email.message} />}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block font-mono text-xs text-text-muted">
              消息 <span className="text-accent">*</span>
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="想聊点什么…"
              className={`${inputCls} resize-y`}
              {...register('message', { required: '请填写消息', minLength: { value: 10, message: '至少 10 个字符' } })}
            />
            {errors.message && <FieldError msg={errors.message.message} />}
          </div>

          <button
            type="submit"
            disabled={state === 'sending'}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-medium text-bg-primary shadow-glow-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-light disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state === 'sending' ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-bg-primary/40 border-t-bg-primary" />
                发送中…
              </>
            ) : (
              <>
                <Send size={17} />
                发送消息
              </>
            )}
          </button>

          {/* 状态提示 */}
          {state === 'success' && (
            <p className="flex items-center gap-2 text-sm text-green-400">
              <CheckCircle2 size={17} /> 消息已发送，我会尽快回复你！
            </p>
          )}
          {state === 'error' && (
            <p className="flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={17} /> 发送失败，请稍后重试或直接邮件联系。
            </p>
          )}
        </form>
        </ScrollReveal>

        {/* 右：直接联系 + 社交链接 */}
        <ScrollReveal direction="right" delay={0.15}>
        <aside className="flex flex-col justify-start gap-8 md:pt-1">
          <div>
            <h3 className="font-heading text-lg font-semibold text-text-primary">更直接的方式</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              也欢迎通过邮件或社交平台联系我，通常在 24 小时内回复。
            </p>
            <a
              href={`mailto:${profile.socials.email}`}
              className="mt-4 inline-block font-mono text-sm text-accent underline-offset-4 transition-colors hover:underline"
            >
              {profile.socials.email}
            </a>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-text-muted">
              // find me on
            </h3>
            <SocialLinks />
          </div>

          {/* 装饰 */}
          <div className="hidden rounded-lg border border-dashed border-bg-tertiary p-5 font-mono text-xs leading-relaxed text-text-muted md:block">
            <span className="text-accent">$</span> while (alive) &#123;
            <br />
            &nbsp;&nbsp;keep_creating();
            <br />
            &#125;
          </div>
        </aside>
        </ScrollReveal>
      </div>
    </Section>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
      <AlertCircle size={13} /> {msg}
    </p>
  );
}
