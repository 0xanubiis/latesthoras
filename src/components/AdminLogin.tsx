import { useState } from 'react';

interface Props {
  onBack: () => void;
  onLogin: () => void;
}

export default function AdminLogin({ onBack, onLogin }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (email === 'admin@horas.com' && password === 'admin123') {
      onLogin();
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div
      className="flex items-center justify-center"
      style={{
        backgroundColor: '#161616',
        minHeight: '100vh',
        padding: '40px 20px'
      }}
    >
      <div
        className="grid overflow-hidden opacity-0 animate-modal-scale"
        style={{
          width: '1100px',
          height: '580px',
          backgroundColor: '#1A1A1A',
          borderRadius: '14px',
          gridTemplateColumns: '45% 55%',
          animationFillMode: 'forwards',
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            backgroundColor: '#E6E6E6',
            borderTopLeftRadius: '14px',
            borderBottomLeftRadius: '14px',
          }}
        >
          <div className="absolute top-8 left-8 flex items-center gap-6">
            <span
              className="text-white uppercase"
              style={{
                fontSize: '13px',
                letterSpacing: '0.25em',
                fontWeight: 600,
              }}
            >
              HORAS
            </span>
            <button
              onClick={onBack}
              className="text-white uppercase transition-button active:scale-[0.96]"
              style={{
                fontSize: '11px',
                letterSpacing: '0.2em',
                fontWeight: 400,
                opacity: 0.6,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '0.6';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              BACK TO WEBSITE
            </button>
          </div>

          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url("/download_(9).jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.85,
            }}
          />
        </div>

        <div
          className="flex flex-col items-center justify-center px-16"
          style={{ backgroundColor: '#1A1A1A' }}
        >
          <div className="w-full max-w-md">
            <h1
              className="text-white uppercase text-center mb-2"
              style={{
                fontSize: '24px',
                fontWeight: 600,
                letterSpacing: '0.15em',
              }}
            >
              SIGN IN
            </h1>

            <p
              className="text-white text-center mb-2"
              style={{
                fontSize: '11px',
                letterSpacing: '0.05em',
                opacity: 0.6,
              }}
            >
              Authorized personnel only.
            </p>

            <p
              className="text-white text-center mb-6"
              style={{
                fontSize: '9px',
                letterSpacing: '0.05em',
                opacity: 0.4,
              }}
            >
              Use admin@horas.com / admin123
            </p>

            {error && (
              <div
                className="text-center mb-4"
                style={{
                  padding: '10px',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '7px',
                }}
              >
                <p
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    color: '#EF4444',
                  }}
                >
                  {error}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 opacity-0 animate-card-stagger" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
              <div>
                <input
                  type="email"
                  placeholder="EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full transition-all"
                  style={{
                    padding: '13px 15px',
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.6)',
                    borderRadius: '7px',
                    color: '#FFFFFF',
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    outline: 'none',
                  }}
                  onFocus={(e) => {
                    e.target.style.border = '1px solid rgba(255,255,255,1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.border = '1px solid rgba(255,255,255,0.6)';
                  }}
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="PASSWORD"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full transition-all"
                  style={{
                    padding: '13px 15px',
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.6)',
                    borderRadius: '7px',
                    color: '#FFFFFF',
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    outline: 'none',
                  }}
                  onFocus={(e) => {
                    e.target.style.border = '1px solid rgba(255,255,255,1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.border = '1px solid rgba(255,255,255,0.6)';
                  }}
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setRememberMe(!rememberMe)}
                  className="flex-shrink-0"
                  style={{
                    width: '18px',
                    height: '18px',
                    border: '1px solid rgba(255,255,255,0.6)',
                    borderRadius: '3px',
                    backgroundColor: rememberMe ? '#FFFFFF' : 'transparent',
                    position: 'relative',
                  }}
                >
                  {rememberMe && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '10px',
                        height: '10px',
                        backgroundColor: '#1A1A1A',
                      }}
                    />
                  )}
                </button>
                <span
                  className="text-white"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    opacity: 0.7,
                  }}
                >
                  REMEMBER ME
                </span>
              </div>

              <button
                type="submit"
                className="w-full transition-opacity"
                style={{
                  padding: '15px 0',
                  backgroundColor: '#000000',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '7px',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  marginTop: '6px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.85';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
              >
                ENTER
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
