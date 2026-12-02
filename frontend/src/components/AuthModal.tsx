import { motion, AnimatePresence } from 'motion/react'
import { AlertCircle, KeyRound, Lock, Mail, User, X } from 'lucide-react'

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
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[2rem] border border-[#E6D9CA] bg-[#FFFDF9] p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Cerrar ventana"
              className="absolute right-4 top-4 rounded-full p-2 text-[#8C6D58] transition hover:bg-[#FAF6F0]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#21140E] text-[#E5B973]">
              {authMode === 'forgot' ? (
                <KeyRound className="h-5 w-5" />
              ) : (
                <User className="h-5 w-5" />
              )}
            </div>

            <h2 className="font-serif mt-4 text-3xl font-semibold text-[#21140E]">
              {authMode === 'login' && 'Inicia sesión'}
              {authMode === 'register' && 'Crea tu cuenta'}
              {authMode === 'forgot' && 'Recupera tu contraseña'}
            </h2>
            <p className="mt-1 text-sm text-[#6B4C3B]">
              {authMode === 'login' &&
                'Accede a tu historial de pedidos y compra en un clic.'}
              {authMode === 'register' &&
                'Regístrate para guardar tus pedidos y gestionar tu selección.'}
              {authMode === 'forgot' &&
                (resetStep === 1
                  ? 'Introduce el correo de tu cuenta para recibir un código de recuperación.'
                  : 'Introduce el código y elige tu nueva contraseña.')}
            </p>

            {authNotice && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
                <Lock className="h-4 w-4 shrink-0 text-amber-700" />
                <span>{authNotice}</span>
              </div>
            )}

            {authError && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{authError}</span>
              </div>
            )}

            {authMode !== 'forgot' && (
              <div className="relative mt-5 grid grid-cols-2 rounded-full bg-[#F3ECE2] p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => onSwitchMode('login')}
                  className={`relative z-10 rounded-full py-2 transition ${
                    authMode === 'login' ? 'text-white' : 'text-[#6B4C3B]'
                  }`}
                >
                  {authMode === 'login' && (
                    <motion.span
                      layoutId="authTabPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#21140E] shadow-sm"
                    />
                  )}
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode('register')}
                  className={`relative z-10 rounded-full py-2 transition ${
                    authMode === 'register' ? 'text-white' : 'text-[#6B4C3B]'
                  }`}
                >
                  {authMode === 'register' && (
                    <motion.span
                      layoutId="authTabPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#21140E] shadow-sm"
                    />
                  )}
                  Crear cuenta
                </button>
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#6B4C3B]">
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => onChangeName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD1C0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#21140E]"
                  />
                </div>
              )}

              {(authMode !== 'forgot' || resetStep === 1) && (
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#6B4C3B]">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => onChangeEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD1C0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#21140E]"
                  />
                </div>
              )}

              {authMode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#6B4C3B]">
                      Contraseña
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={onStartForgot}
                        className="text-xs font-medium text-[#B45309] hover:underline"
                      >
                        ¿Has olvidado tu contraseña?
                      </button>
                    )}
                  </div>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={authPassword}
                    onChange={(e) => onChangePassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD1C0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#21140E]"
                  />
                </div>
              )}

              {authMode === 'forgot' && resetStep === 2 && (
                <>
                  {resetEmailSent ? (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
                      <Mail className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>Te hemos enviado el código de 6 dígitos a tu correo.</span>
                    </div>
                  ) : (
                    demoResetCode && (
                      <div className="rounded-xl border border-[#E6D9CA] bg-[#FAF6F0] px-4 py-3 text-xs text-[#5C4334]">
                        Código de verificación (modo demo):{' '}
                        <span className="font-bold tracking-widest text-[#21140E]">
                          {demoResetCode}
                        </span>
                      </div>
                    )
                  )}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#6B4C3B]">
                      Código de 6 dígitos
                    </label>
                    <input
                      type="text"
                      required
                      value={resetCode}
                      onChange={(e) => onChangeResetCode(e.target.value)}
                      placeholder="123456"
                      className="mt-1.5 w-full rounded-xl border border-[#DFD1C0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#21140E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#6B4C3B]">
                      Nueva contraseña
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => onChangeNewPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      className="mt-1.5 w-full rounded-xl border border-[#DFD1C0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#21140E]"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-full bg-[#21140E] py-3 text-sm font-semibold text-white transition hover:bg-[#3A2318] disabled:opacity-60"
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
                onClick={() => onSwitchMode('login')}
                className="mt-4 w-full text-center text-xs font-medium text-[#8C6D58] hover:text-[#21140E]"
              >
                Volver a iniciar sesión
              </button>
            ) : (
              <button
                onClick={onClose}
                className="mt-4 w-full text-center text-xs font-medium text-[#8C6D58] hover:text-[#21140E]"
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
