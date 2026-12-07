import { useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AlertCircle, KeyRound, Lock, Mail, User, X } from 'lucide-react'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'

export type AuthMode = 'login' | 'register' | 'forgot'

interface AuthModalProps {
  isOpen: boolean
  authMode: AuthMode
  authNotice: string | null
  authError: string | null
  authLoading: boolean
  authName: string
  authEmail: string
  authPassword: string
  resetStep: 1 | 2
  resetCode: string
  resetEmailSent: boolean
  demoResetCode: string | null
  newPassword: string
  onClose: () => void
  onSwitchMode: (mode: AuthMode) => void
  onChangeName: (value: string) => void
  onChangeEmail: (value: string) => void
  onChangePassword: (value: string) => void
  onChangeResetCode: (value: string) => void
  onChangeNewPassword: (value: string) => void
  onStartForgot: () => void
  onSubmit: (e: React.FormEvent) => void
}

export function AuthModal({
  isOpen,
  authMode,
  authNotice,
  authError,
  authLoading,
  authName,
  authEmail,
  authPassword,
  resetStep,
  resetCode,
  resetEmailSent,
  demoResetCode,
  newPassword,
  onClose,
  onSwitchMode,
  onChangeName,
  onChangeEmail,
  onChangePassword,
  onChangeResetCode,
  onChangeNewPassword,
  onStartForgot,
  onSubmit,
}: AuthModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  useDialogAccessibility(isOpen, modalRef, onClose)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-sm border border-[#DFD5C6] bg-[#FCFBF8] p-8 shadow-2xl outline-none"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ventana"
              className="absolute right-4 top-4 p-2 text-[#6E5443] transition hover:text-[#18100C]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6629]">
              {authMode === 'forgot' ? (
                <KeyRound className="h-3.5 w-3.5" />
              ) : (
                <User className="h-3.5 w-3.5" />
              )}
              <span>Atelier Cacao · Cuenta</span>
            </div>

            <h2
              id="auth-modal-title"
              className="font-serif mt-2 text-3xl font-semibold text-[#18100C]"
            >
              {authMode === 'login' && 'Inicia sesión'}
              {authMode === 'register' && 'Crea tu cuenta'}
              {authMode === 'forgot' && 'Recupera tu contraseña'}
            </h2>
            <p className="mt-1 text-sm text-[#5C4638]">
              {authMode === 'login' &&
                'Accede a tu historial de pedidos y conserva tus selecciones.'}
              {authMode === 'register' &&
                'Regístrate para guardar tus pedidos y gestionar tu selección.'}
              {authMode === 'forgot' &&
                (resetStep === 1
                  ? 'Introduce el correo de tu cuenta para recibir un código de recuperación.'
                  : 'Introduce el código y elige tu nueva contraseña.')}
            </p>

            {authNotice && (
              <div className="mt-4 flex items-center gap-2 border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-950">
                <Lock className="h-4 w-4 shrink-0 text-amber-700" />
                <span>{authNotice}</span>
              </div>
            )}

            {authError && (
              <div className="mt-4 flex items-center gap-2 border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{authError}</span>
              </div>
            )}

            {authMode !== 'forgot' && (
              <div className="mt-5 grid grid-cols-2 border-b border-[#DFD5C6] text-xs font-semibold uppercase tracking-[0.14em]">
                <button
                  type="button"
                  onClick={() => onSwitchMode('login')}
                  className={`relative py-2.5 transition ${
                    authMode === 'login' ? 'text-[#18100C]' : 'text-[#6E5443]'
                  }`}
                >
                  Iniciar sesión
                  {authMode === 'login' && (
                    <motion.span
                      layoutId="authTabUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#18100C]"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode('register')}
                  className={`relative py-2.5 transition ${
                    authMode === 'register' ? 'text-[#18100C]' : 'text-[#6E5443]'
                  }`}
                >
                  Crear cuenta
                  {authMode === 'register' && (
                    <motion.span
                      layoutId="authTabUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#18100C]"
                    />
                  )}
                </button>
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              {authMode === 'register' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4638]"
                  >
                    Nombre
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    maxLength={120}
                    value={authName}
                    onChange={(e) => onChangeName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full border border-[#D8CCBC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#18100C]"
                  />
                </div>
              )}

              {(authMode !== 'forgot' || resetStep === 1) && (
                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4638]"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => onChangeEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="mt-1.5 w-full border border-[#D8CCBC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#18100C]"
                  />
                </div>
              )}

              {authMode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4638]"
                    >
                      Contraseña
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={onStartForgot}
                        className="text-xs font-medium text-[#9A6629] hover:underline"
                      >
                        ¿Has olvidado tu contraseña?
                      </button>
                    )}
                  </div>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={authPassword}
                    onChange={(e) => onChangePassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="mt-1.5 w-full border border-[#D8CCBC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#18100C]"
                  />
                </div>
              )}

              {authMode === 'forgot' && resetStep === 2 && (
                <>
                  {resetEmailSent ? (
                    <div className="flex items-center gap-2 border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
                      <Mail className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>Te hemos enviado el código de 6 dígitos a tu correo.</span>
                    </div>
                  ) : (
                    demoResetCode && (
                      <div className="border border-[#DFD5C6] bg-[#F6F2EA] px-4 py-3 text-xs text-[#523F33]">
                        Código de verificación (modo demostración):{' '}
                        <span className="font-bold tracking-widest text-[#18100C]">
                          {demoResetCode}
                        </span>
                      </div>
                    )
                  )}
                  <div>
                    <label
                      htmlFor="auth-reset-code"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4638]"
                    >
                      Código de 6 dígitos
                    </label>
                    <input
                      id="auth-reset-code"
                      type="text"
                      required
                      value={resetCode}
                      onChange={(e) => onChangeResetCode(e.target.value)}
                      placeholder="123456"
                      className="mt-1.5 w-full border border-[#D8CCBC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#18100C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="auth-new-password"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4638]"
                    >
                      Nueva contraseña
                    </label>
                    <input
                      id="auth-new-password"
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => onChangeNewPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      className="mt-1.5 w-full border border-[#D8CCBC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#18100C]"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-sm bg-[#18100C] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F2EA] transition hover:bg-[#2F1F17] disabled:opacity-60"
              >
                {authLoading
                  ? 'Cargando...'
                  : authMode === 'login'
                    ? 'Iniciar sesión'
                    : authMode === 'register'
                      ? 'Crear cuenta y entrar'
                      : resetStep === 1
                        ? 'Enviar código de recuperación'
                        : 'Guardar nueva contraseña'}
              </button>
            </form>

            {authMode === 'forgot' ? (
              <button
                type="button"
                onClick={() => onSwitchMode('login')}
                className="mt-4 w-full text-center text-xs font-medium text-[#6E5443] hover:text-[#18100C]"
              >
                Volver a iniciar sesión
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="mt-4 w-full text-center text-xs font-medium text-[#6E5443] hover:text-[#18100C]"
              >
                Seguir navegando como invitado
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
