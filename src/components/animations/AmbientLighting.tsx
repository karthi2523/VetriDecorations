import { animationConfig } from '../../config/animations';

interface AmbientLightingProps {
  variant?: 'hero' | 'dark' | 'light';
  className?: string;
}

export function AmbientLighting({
  variant = 'hero',
  className = '',
}: AmbientLightingProps) {
  if (!animationConfig.enabled || !animationConfig.ambientLighting.enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      {variant === 'hero' && (
        <>
          <div
            className="absolute -top-24 right-[-8%] w-[520px] h-[520px] rounded-full blur-[95px] animate-[ambient-drift-a_18s_ease-in-out_infinite]"
            style={{
              background:
                'radial-gradient(circle, rgba(214,186,124,0.22) 0%, rgba(238,208,203,0.08) 52%, transparent 75%)',
            }}
          />
          <div
            className="absolute bottom-[-12%] left-[24%] w-[460px] h-[460px] rounded-full blur-[110px] animate-[ambient-drift-b_22s_ease-in-out_infinite]"
            style={{
              background:
                'radial-gradient(circle, rgba(238,208,203,0.16) 0%, rgba(182,141,64,0.06) 55%, transparent 76%)',
            }}
          />
        </>
      )}

      {variant === 'dark' && (
        <div
          className="absolute -top-16 -right-16 w-[440px] h-[440px] rounded-full blur-[100px] animate-[ambient-drift-a_20s_ease-in-out_infinite]"
          style={{
            background:
              'radial-gradient(circle, rgba(214,186,124,0.18) 0%, rgba(238,208,203,0.06) 55%, transparent 75%)',
          }}
        />
      )}

      {variant === 'light' && (
        <div
          className="absolute top-12 left-[-8%] w-[480px] h-[480px] rounded-full blur-[110px] animate-[ambient-drift-b_24s_ease-in-out_infinite]"
          style={{
            background:
              'radial-gradient(circle, rgba(238,208,203,0.26) 0%, rgba(214,186,124,0.08) 55%, transparent 75%)',
          }}
        />
      )}
    </div>
  );
}
