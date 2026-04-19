import { useState } from 'react'
import { Palette, WhatsappLogo, Tooth, Smiley, Sparkle, Heart, BabyCarriage, Check, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'

type ThemeId = 'bento' | 'glass' | 'minimal' | 'neuro' | 'brutal' | 'corporate' | 'organic'

interface ThemeConfig {
  id: ThemeId
  name: string
  heroClass: string
  sectionClass: string
  cardClass: string
  buttonClass: string
  titleClass: string
  subtitleClass: string
  bodyClass: string
  containerClass: string
  serviceGridClass: string
  iconWrapperClass: string
  fontFamily: string
  backgroundPattern?: string
}

const themes: ThemeConfig[] = [
  {
    id: 'bento',
    name: 'Bento Grid',
    heroClass: 'bg-gradient-to-br from-[oklch(0.95_0.01_220)] to-[oklch(0.92_0.03_180)] min-h-screen',
    sectionClass: 'bg-[oklch(0.99_0_0)] py-20',
    cardClass: 'bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-[oklch(0.90_0.02_220)]',
    buttonClass: 'bg-[oklch(0.70_0.20_160)] hover:bg-[oklch(0.65_0.22_160)] text-white rounded-full px-8 py-4 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200',
    titleClass: 'font-bold text-[oklch(0.25_0.12_220)] tracking-tight',
    subtitleClass: 'text-[oklch(0.45_0.08_220)] font-medium',
    bodyClass: 'text-[oklch(0.35_0.06_220)] leading-relaxed',
    containerClass: 'max-w-7xl mx-auto px-6',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    iconWrapperClass: 'w-16 h-16 rounded-2xl bg-[oklch(0.70_0.20_160)]/10 flex items-center justify-center mb-4',
    fontFamily: 'Inter',
  },
  {
    id: 'glass',
    name: 'Glassmorphism',
    heroClass: 'relative min-h-screen overflow-hidden',
    sectionClass: 'relative py-20 backdrop-blur-sm',
    cardClass: 'backdrop-blur-xl bg-white/30 rounded-3xl p-8 border border-white/50 shadow-2xl hover:bg-white/40 transition-all duration-300',
    buttonClass: 'backdrop-blur-md bg-[oklch(0.75_0.15_200)]/80 hover:bg-[oklch(0.75_0.15_200)] text-white rounded-full px-8 py-4 font-semibold text-lg shadow-xl hover:scale-105 transition-all duration-200 border border-white/30',
    titleClass: 'font-bold text-[oklch(0.30_0.08_280)] tracking-tight',
    subtitleClass: 'text-[oklch(0.40_0.10_260)] font-medium',
    bodyClass: 'text-[oklch(0.35_0.08_270)] leading-relaxed',
    containerClass: 'max-w-7xl mx-auto px-6 relative z-10',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    iconWrapperClass: 'w-16 h-16 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center mb-4 border border-white/50',
    fontFamily: 'Inter',
    backgroundPattern: 'bg-gradient-to-br from-[oklch(0.90_0.08_220)] via-[oklch(0.92_0.06_280)] to-[oklch(0.88_0.10_320)]',
  },
  {
    id: 'minimal',
    name: 'Minimalismo Clínico',
    heroClass: 'bg-white min-h-screen',
    sectionClass: 'bg-white py-24',
    cardClass: 'bg-[oklch(0.98_0_0)] rounded-sm p-10 hover:bg-[oklch(0.96_0_0)] transition-all duration-200 border-l-4 border-[oklch(0.55_0.18_220)]',
    buttonClass: 'bg-[oklch(0.55_0.18_220)] hover:brightness-110 text-white rounded-sm px-10 py-4 font-medium text-base tracking-wide transition-all duration-200',
    titleClass: 'font-bold text-[oklch(0.20_0.02_220)] tracking-tighter',
    subtitleClass: 'text-[oklch(0.45_0.04_220)] font-normal tracking-wide',
    bodyClass: 'text-[oklch(0.40_0.03_220)] leading-loose font-light',
    containerClass: 'max-w-6xl mx-auto px-8',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 gap-8',
    iconWrapperClass: 'w-12 h-12 rounded-sm bg-[oklch(0.55_0.18_220)] flex items-center justify-center mb-6',
    fontFamily: 'Inter',
  },
  {
    id: 'neuro',
    name: 'Neumorfismo',
    heroClass: 'bg-[oklch(0.88_0.02_240)] min-h-screen',
    sectionClass: 'bg-[oklch(0.88_0.02_240)] py-20',
    cardClass: 'bg-[oklch(0.88_0.02_240)] rounded-3xl p-8 transition-all duration-300',
    buttonClass: 'bg-[oklch(0.88_0.02_240)] hover:bg-[oklch(0.60_0.16_200)] hover:text-white text-[oklch(0.30_0.12_200)] rounded-full px-8 py-4 font-semibold text-lg transition-all duration-300',
    titleClass: 'font-bold text-[oklch(0.25_0.08_240)] tracking-tight',
    subtitleClass: 'text-[oklch(0.40_0.08_240)] font-medium',
    bodyClass: 'text-[oklch(0.35_0.06_240)] leading-relaxed',
    containerClass: 'max-w-7xl mx-auto px-6',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    iconWrapperClass: 'w-16 h-16 rounded-full bg-[oklch(0.88_0.02_240)] flex items-center justify-center mb-4',
    fontFamily: 'Inter',
  },
  {
    id: 'brutal',
    name: 'Brutalist Moderno',
    heroClass: 'bg-[oklch(0.98_0_0)] min-h-screen',
    sectionClass: 'bg-white py-20',
    cardClass: 'bg-white rounded-none p-8 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform duration-150',
    buttonClass: 'bg-[oklch(0.65_0.28_30)] hover:bg-black text-white rounded-none px-8 py-4 font-bold text-lg border-4 border-black hover:scale-105 transition-all duration-150 uppercase tracking-wider',
    titleClass: 'font-black text-black tracking-tighter uppercase',
    subtitleClass: 'text-[oklch(0.30_0_0)] font-bold uppercase tracking-wide',
    bodyClass: 'text-[oklch(0.25_0_0)] leading-relaxed font-medium',
    containerClass: 'max-w-7xl mx-auto px-6',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    iconWrapperClass: 'w-16 h-16 rounded-none bg-[oklch(0.65_0.28_30)] flex items-center justify-center mb-4 border-4 border-black',
    fontFamily: 'Inter',
  },
  {
    id: 'corporate',
    name: 'Corporate Trust',
    heroClass: 'bg-gradient-to-b from-[oklch(0.30_0.10_240)] to-[oklch(0.25_0.08_240)] min-h-screen text-white',
    sectionClass: 'bg-[oklch(0.95_0.01_240)] py-24',
    cardClass: 'bg-white rounded-lg p-10 shadow-md hover:shadow-2xl transition-all duration-300 border-t-4 border-[oklch(0.55_0.18_30)]',
    buttonClass: 'bg-[oklch(0.55_0.18_30)] hover:bg-[oklch(0.50_0.20_30)] text-white rounded-md px-10 py-4 font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200 uppercase tracking-widest',
    titleClass: 'font-bold text-[oklch(0.30_0.10_240)] tracking-tight',
    subtitleClass: 'text-[oklch(0.50_0.08_240)] font-semibold',
    bodyClass: 'text-[oklch(0.40_0.06_240)] leading-loose',
    containerClass: 'max-w-6xl mx-auto px-8',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 gap-10',
    iconWrapperClass: 'w-14 h-14 rounded-md bg-[oklch(0.30_0.10_240)] flex items-center justify-center mb-6',
    fontFamily: 'Playfair Display',
  },
  {
    id: 'organic',
    name: 'Organic Wellness',
    heroClass: 'bg-gradient-to-br from-[oklch(0.92_0.04_80)] via-[oklch(0.90_0.05_100)] to-[oklch(0.88_0.06_120)] min-h-screen',
    sectionClass: 'bg-[oklch(0.95_0.02_80)] py-20',
    cardClass: 'bg-[oklch(0.97_0.02_80)] rounded-[2rem] p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[oklch(0.80_0.06_100)]',
    buttonClass: 'bg-[oklch(0.60_0.12_60)] hover:bg-[oklch(0.55_0.14_60)] text-white rounded-full px-8 py-4 font-semibold text-lg shadow-lg hover:scale-105 transition-all duration-200',
    titleClass: 'font-bold text-[oklch(0.35_0.10_140)] tracking-tight',
    subtitleClass: 'text-[oklch(0.45_0.08_130)] font-medium',
    bodyClass: 'text-[oklch(0.40_0.08_120)] leading-relaxed',
    containerClass: 'max-w-7xl mx-auto px-6',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    iconWrapperClass: 'w-16 h-16 rounded-full bg-[oklch(0.50_0.10_140)]/20 flex items-center justify-center mb-4',
    fontFamily: 'Inter',
  },
]

const services = [
  {
    icon: Tooth,
    title: 'Ortodontia',
    description: 'Alinhamento invisível e aparelhos modernos. Recupere a estética e a função mastigatória com discrição.',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&auto=format&fit=crop',
  },
  {
    icon: Sparkle,
    title: 'Implantodontia',
    description: 'A solução definitiva para a perda de dentes. Implantes de alta tecnologia com recuperação rápida e segura.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&auto=format&fit=crop',
  },
  {
    icon: Smiley,
    title: 'Dentística',
    description: 'A arte de restaurar sorrisos. Clareamentos, facetas e resinas que devolvem o brilho natural dos seus dentes.',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981c8ab8dc?w=800&auto=format&fit=crop',
  },
  {
    icon: Heart,
    title: 'Endodontia',
    description: 'Tratamento de canal humanizado. Tecnologia de ponta para eliminar a dor e preservar seu dente natural.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop',
  },
  {
    icon: BabyCarriage,
    title: 'Odontopediatria',
    description: 'A primeira experiência precisa ser mágica. Cuidado lúdico e especializado para os pequenos crescerem com sorrisos saudáveis.',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&auto=format&fit=crop',
  },
]

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&auto=format&fit=crop',
    alt: 'Consultório moderno',
  },
  {
    url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&auto=format&fit=crop',
    alt: 'Equipamentos de ponta',
  },
  {
    url: 'https://images.unsplash.com/photo-1609840114035-3c981c8ab8dc?w=1200&auto=format&fit=crop',
    alt: 'Ambiente acolhedor',
  },
  {
    url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop',
    alt: 'Atendimento especializado',
  },
]

function App() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>('bento')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const theme = themes.find(t => t.id === activeTheme) || themes[0]

  const handleThemeChange = (themeId: ThemeId) => {
    setActiveTheme(themeId)
    setSidebarOpen(false)
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de agendar uma avaliação odontológica.')
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank')
  }

  const NeuroCard = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div
      className={className}
      style={{
        boxShadow: '8px 8px 16px rgba(0,0,0,0.1), -8px -8px 16px rgba(255,255,255,0.7)',
      }}
    >
      {children}
    </div>
  )

  const NeuroButton = ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={theme.buttonClass}
      style={{
        boxShadow: '6px 6px 12px rgba(0,0,0,0.1), -6px -6px 12px rgba(255,255,255,0.7)',
      }}
    >
      {children}
    </button>
  )

  const NeuroIconWrapper = ({ children }: { children: React.ReactNode }) => (
    <div
      className={theme.iconWrapperClass}
      style={{
        boxShadow: 'inset 4px 4px 8px rgba(0,0,0,0.1), inset -4px -4px 8px rgba(255,255,255,0.7)',
      }}
    >
      {children}
    </div>
  )

  return (
    <div className="min-h-screen transition-all duration-300" style={{ fontFamily: theme.fontFamily }}>
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed left-6 top-6 z-50 bg-white hover:bg-gray-50 p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-200 border border-gray-200"
        aria-label="Abrir menu de temas"
      >
        <Palette size={24} weight="duotone" className="text-[oklch(0.55_0.18_220)]" />
      </button>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed left-0 top-0 h-full w-80 bg-white shadow-2xl z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Estilos Visuais</h2>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Fechar menu"
                >
                  <X size={24} weight="bold" />
                </button>
              </div>

              <div className="space-y-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleThemeChange(t.id)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-200 border-2 ${
                      activeTheme === t.id
                        ? 'bg-[oklch(0.55_0.18_220)] text-white border-[oklch(0.55_0.18_220)] shadow-lg'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{t.name}</span>
                      {activeTheme === t.id && <Check size={20} weight="bold" />}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className={theme.heroClass}>
        {theme.backgroundPattern && (
          <div className={`absolute inset-0 ${theme.backgroundPattern}`} />
        )}
        <div className={`${theme.containerClass} relative z-10`}>
          <div className="flex flex-col items-center justify-center min-h-screen text-center py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <Tooth
                size={64}
                weight="duotone"
                className={activeTheme === 'corporate' ? 'text-white' : 'text-[oklch(0.55_0.18_220)]'}
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`${theme.titleClass} text-5xl md:text-6xl lg:text-7xl mb-6 max-w-5xl ${
                activeTheme === 'corporate' ? 'text-white' : ''
              }`}
              style={{ letterSpacing: '-0.02em' }}
            >
              O sorriso que você sempre sonhou, com a tecnologia que você merece.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`${theme.subtitleClass} text-xl md:text-2xl mb-12 max-w-3xl ${
                activeTheme === 'corporate' ? 'text-white/90' : ''
              }`}
            >
              Cuidado especializado em São Mateus para transformar sua saúde bucal com conforto e precisão.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {activeTheme === 'neuro' ? (
                <NeuroButton onClick={handleWhatsAppClick}>
                  <div className="flex items-center gap-3">
                    <WhatsappLogo size={24} weight="fill" />
                    <span>Agendar Avaliação via WhatsApp</span>
                  </div>
                </NeuroButton>
              ) : (
                <Button onClick={handleWhatsAppClick} className={theme.buttonClass}>
                  <div className="flex items-center gap-3">
                    <WhatsappLogo size={24} weight="fill" />
                    <span>Agendar Avaliação via WhatsApp</span>
                  </div>
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <div className={theme.sectionClass}>
        {theme.backgroundPattern && activeTheme === 'glass' && (
          <div className={`absolute inset-0 ${theme.backgroundPattern} -z-10`} />
        )}
        <div className={theme.containerClass}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`${theme.titleClass} text-4xl md:text-5xl mb-4`}>
              Especialidades
            </h2>
            <p className={`${theme.subtitleClass} text-lg md:text-xl max-w-3xl mx-auto`}>
              Tratamentos de excelência para cada necessidade
            </p>
          </motion.div>

          <div className={theme.serviceGridClass}>
            {services.map((service, index) => {
              const ServiceCard = activeTheme === 'neuro' ? NeuroCard : 'div'
              const IconWrapper = activeTheme === 'neuro' ? NeuroIconWrapper : 'div'

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ServiceCard className={activeTheme === 'neuro' ? theme.cardClass : theme.cardClass}>
                    <div className="relative overflow-hidden rounded-xl mb-4">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <IconWrapper className={activeTheme !== 'neuro' ? theme.iconWrapperClass : ''}>
                      <service.icon
                        size={32}
                        weight="duotone"
                        className={
                          activeTheme === 'minimal'
                            ? 'text-white'
                            : activeTheme === 'corporate'
                            ? 'text-white'
                            : activeTheme === 'brutal'
                            ? 'text-white'
                            : 'text-[oklch(0.55_0.18_220)]'
                        }
                      />
                    </IconWrapper>
                    <h3 className={`${theme.titleClass} text-2xl mb-3`}>{service.title}</h3>
                    <p className={`${theme.bodyClass} text-base`}>{service.description}</p>
                  </ServiceCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <div className={theme.sectionClass}>
        <div className={theme.containerClass}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className={`${theme.titleClass} text-4xl md:text-5xl mb-6`}>
                Sobre a Clínica
              </h2>
              <p className={`${theme.bodyClass} text-lg mb-6`}>
                Mais que uma clínica, um centro de excelência. Unimos profissionais qualificados e infraestrutura digital para um diagnóstico preciso.
              </p>
              <p className={`${theme.bodyClass} text-lg mb-8`}>
                Nossa equipe está comprometida em oferecer o melhor atendimento, combinando experiência clínica com as mais avançadas tecnologias odontológicas disponíveis.
              </p>
              {activeTheme === 'neuro' ? (
                <NeuroButton onClick={handleWhatsAppClick}>
                  <div className="flex items-center gap-3">
                    <WhatsappLogo size={24} weight="fill" />
                    <span>Entre em Contato</span>
                  </div>
                </NeuroButton>
              ) : (
                <Button onClick={handleWhatsAppClick} className={theme.buttonClass}>
                  <div className="flex items-center gap-3">
                    <WhatsappLogo size={24} weight="fill" />
                    <span>Entre em Contato</span>
                  </div>
                </Button>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: '15+', label: 'Anos de Experiência' },
                { number: '5000+', label: 'Pacientes Atendidos' },
                { number: '98%', label: 'Satisfação' },
                { number: '24/7', label: 'Suporte' },
              ].map((stat, index) => {
                const StatCard = activeTheme === 'neuro' ? NeuroCard : 'div'
                return (
                  <StatCard
                    key={stat.label}
                    className={activeTheme === 'neuro' ? theme.cardClass : theme.cardClass}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className={`${theme.titleClass} text-4xl mb-2`}>{stat.number}</div>
                      <div className={`${theme.bodyClass} text-sm`}>{stat.label}</div>
                    </motion.div>
                  </StatCard>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>

      <div className={theme.sectionClass}>
        {theme.backgroundPattern && activeTheme === 'glass' && (
          <div className={`absolute inset-0 ${theme.backgroundPattern} -z-10`} />
        )}
        <div className={theme.containerClass}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`${theme.titleClass} text-4xl md:text-5xl mb-4`}>
              Nossa Estrutura
            </h2>
            <p className={`${theme.subtitleClass} text-lg md:text-xl max-w-3xl mx-auto`}>
              Conheça nosso ambiente moderno e acolhedor
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryImages.map((image, index) => {
              const ImageCard = activeTheme === 'neuro' ? NeuroCard : 'div'
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ImageCard
                    className={
                      activeTheme === 'neuro'
                        ? `${theme.cardClass} p-0 overflow-hidden`
                        : activeTheme === 'glass'
                        ? 'backdrop-blur-xl bg-white/20 rounded-3xl p-0 border border-white/50 shadow-2xl overflow-hidden'
                        : activeTheme === 'brutal'
                        ? 'bg-white rounded-none border-4 border-black overflow-hidden hover:translate-x-1 hover:translate-y-1 transition-transform duration-150'
                        : 'bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300'
                    }
                  >
                    <div className="relative overflow-hidden group">
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${
                        activeTheme === 'brutal' 
                          ? 'from-black via-black/50 to-transparent'
                          : activeTheme === 'corporate'
                          ? 'from-[oklch(0.30_0.10_240)] via-[oklch(0.30_0.10_240)]/50 to-transparent'
                          : 'from-black/60 via-black/30 to-transparent'
                      } opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6`}>
                        <p className={`${theme.titleClass} text-white text-xl`}>
                          {image.alt}
                        </p>
                      </div>
                    </div>
                  </ImageCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <div className={activeTheme === 'corporate' ? theme.heroClass : theme.sectionClass}>
        <div className={theme.containerClass}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center py-16"
          >
            <h2
              className={`${theme.titleClass} text-4xl md:text-5xl mb-6 ${
                activeTheme === 'corporate' ? 'text-white' : ''
              }`}
            >
              Pronto para transformar seu sorriso?
            </h2>
            <p
              className={`${theme.subtitleClass} text-lg md:text-xl mb-8 max-w-2xl mx-auto ${
                activeTheme === 'corporate' ? 'text-white/90' : ''
              }`}
            >
              Agende sua avaliação e descubra como podemos ajudar você a conquistar o sorriso dos seus sonhos.
            </p>
            {activeTheme === 'neuro' ? (
              <NeuroButton onClick={handleWhatsAppClick}>
                <div className="flex items-center gap-3">
                  <WhatsappLogo size={24} weight="fill" />
                  <span>Agendar Agora</span>
                </div>
              </NeuroButton>
            ) : (
              <Button onClick={handleWhatsAppClick} className={theme.buttonClass}>
                <div className="flex items-center gap-3">
                  <WhatsappLogo size={24} weight="fill" />
                  <span>Agendar Agora</span>
                </div>
              </Button>
            )}
          </motion.div>
        </div>
      </div>

      <footer className={activeTheme === 'corporate' ? 'bg-[oklch(0.20_0.08_240)] text-white py-8' : 'bg-[oklch(0.15_0.02_220)] text-white py-8'}>
        <div className={theme.containerClass}>
          <div className="text-center">
            <p className="text-sm opacity-80">
              © 2024 Clínica Odontológica São Mateus. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
