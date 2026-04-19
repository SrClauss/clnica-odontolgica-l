import { useState } from 'react'
import { Palette, WhatsappLogo, Tooth, Smiley, Sparkle, Heart, BabyCarriage, Check, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import Hero1 from '@/assets/images/Hero1.png'
import ortodontiaImg from '@/assets/images/ortodontia.png'
import implantodontiaImg from '@/assets/images/implantodontia.png'
import dentisticaImg from '@/assets/images/Dentistica.png'
import endodontiaImg from '@/assets/images/endodontia.png'
import odontopediatriaImg from '@/assets/images/odontopediatria.png'
import odontopediatria2Img from '@/assets/images/odontopediatria2.webp'

type ThemeId = 'bento' | 'glass' | 'corporate' | 'organic'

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
  iconColor: string
  fontFamily: string
  backgroundPattern?: string
}

const themes: ThemeConfig[] = [
  {
    id: 'bento',
    name: 'Bento Grid',
    heroClass: 'bg-white min-h-screen relative',
    sectionClass: 'bg-white py-16',
    cardClass: 'bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border-2 border-[oklch(0.92_0.01_220)]',
    buttonClass: 'bg-[oklch(0.55_0.15_175)] hover:bg-[oklch(0.50_0.17_175)] text-white rounded-2xl px-8 py-4 font-semibold text-base shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-200',
    titleClass: 'font-semibold text-[oklch(0.28_0.05_240)] tracking-tight',
    subtitleClass: 'text-[oklch(0.45_0.03_240)] font-normal',
    bodyClass: 'text-[oklch(0.35_0.02_240)] leading-relaxed',
    containerClass: 'max-w-7xl mx-auto px-6',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-6 gap-4',
    iconWrapperClass: 'w-14 h-14 rounded-2xl bg-[oklch(0.96_0.01_220)] flex items-center justify-center mb-3',
    iconColor: 'text-[oklch(0.55_0.15_175)]',
    fontFamily: 'Inter',
  },
  {
    id: 'glass',
    name: 'Glassmorphism',
    heroClass: 'relative min-h-screen overflow-hidden',
    sectionClass: 'relative py-20',
    cardClass: 'backdrop-blur-2xl bg-white/20 rounded-[2rem] p-8 border-2 border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] hover:bg-white/30 hover:border-white/60 transition-all duration-500',
    buttonClass: 'backdrop-blur-xl bg-white/30 hover:bg-white/40 text-[oklch(0.25_0.08_220)] border-2 border-white/50 rounded-full px-10 py-4 font-bold text-base shadow-[0_8px_32px_0_rgba(31,38,135,0.2)] hover:scale-105 transition-all duration-300',
    titleClass: 'font-bold text-white tracking-tight drop-shadow-lg',
    subtitleClass: 'text-white/90 font-medium drop-shadow-md',
    bodyClass: 'text-white/80 leading-relaxed drop-shadow-sm',
    containerClass: 'max-w-7xl mx-auto px-6 relative z-10',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    iconWrapperClass: 'w-16 h-16 rounded-3xl bg-white/30 backdrop-blur-md flex items-center justify-center mb-4 border-2 border-white/40',
    iconColor: 'text-white',
    fontFamily: 'Inter',
    backgroundPattern: 'bg-gradient-to-br from-[oklch(0.75_0.15_280)] via-[oklch(0.65_0.18_240)] to-[oklch(0.70_0.20_200)]',
  },
  {
    id: 'corporate',
    name: 'Corporate Trust',
    heroClass: 'bg-white min-h-screen',
    sectionClass: 'bg-[oklch(0.98_0_0)] py-24',
    cardClass: 'bg-white rounded-lg p-10 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 border-l-4 border-[oklch(0.40_0.12_240)]',
    buttonClass: 'bg-[oklch(0.40_0.12_240)] hover:bg-[oklch(0.35_0.14_240)] text-white rounded px-12 py-4 font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 uppercase tracking-[0.15em]',
    titleClass: 'font-bold text-[oklch(0.25_0.08_240)] tracking-tight',
    subtitleClass: 'text-[oklch(0.45_0.05_240)] font-semibold',
    bodyClass: 'text-[oklch(0.35_0.04_240)] leading-loose',
    containerClass: 'max-w-6xl mx-auto px-8',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 gap-8',
    iconWrapperClass: 'w-16 h-16 rounded bg-[oklch(0.40_0.12_240)] flex items-center justify-center mb-6',
    iconColor: 'text-white',
    fontFamily: 'Playfair Display',
  },
  {
    id: 'organic',
    name: 'Organic Wellness',
    heroClass: 'bg-[oklch(0.98_0.01_120)] min-h-screen relative overflow-hidden',
    sectionClass: 'bg-[oklch(0.97_0.01_100)] py-20 relative',
    cardClass: 'bg-white/90 backdrop-blur-sm rounded-[2.5rem] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] transition-all duration-500 border border-[oklch(0.85_0.03_120)]',
    buttonClass: 'bg-[oklch(0.50_0.10_150)] hover:bg-[oklch(0.45_0.12_150)] text-white rounded-full px-10 py-5 font-semibold text-base shadow-lg hover:scale-[1.03] transition-all duration-300',
    titleClass: 'font-semibold text-[oklch(0.30_0.08_140)] tracking-tight',
    subtitleClass: 'text-[oklch(0.40_0.06_130)] font-normal',
    bodyClass: 'text-[oklch(0.35_0.05_130)] leading-loose',
    containerClass: 'max-w-7xl mx-auto px-6',
    serviceGridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    iconWrapperClass: 'w-20 h-20 rounded-full bg-[oklch(0.92_0.03_140)] flex items-center justify-center mb-5',
    iconColor: 'text-[oklch(0.50_0.10_150)]',
    fontFamily: 'Inter',
  },
]

const services = [
  {
    icon: Tooth,
    title: 'Ortodontia',
    description: 'Alinhamento invisível e aparelhos modernos. Recupere a estética e a função mastigatória com discrição.',
    image: ortodontiaImg,
  },
  {
    icon: Sparkle,
    title: 'Implantodontia',
    description: 'A solução definitiva para a perda de dentes. Implantes de alta tecnologia com recuperação rápida e segura.',
    image: implantodontiaImg,
  },
  {
    icon: Smiley,
    title: 'Dentística',
    description: 'A arte de restaurar sorrisos. Clareamentos, facetas e resinas que devolvem o brilho natural dos seus dentes.',
    image: dentisticaImg,
  },
  {
    icon: Heart,
    title: 'Endodontia',
    description: 'Tratamento de canal humanizado. Tecnologia de ponta para eliminar a dor e preservar seu dente natural.',
    image: endodontiaImg,
  },
  {
    icon: BabyCarriage,
    title: 'Odontopediatria',
    description: 'A primeira experiência precisa ser mágica. Cuidado lúdico e especializado para os pequenos crescerem com sorrisos saudáveis.',
    image: odontopediatriaImg,
  },
]

const galleryImages = [
  {
    url: Hero1,
    alt: 'Consultório moderno',
  },
  {
    url: ortodontiaImg,
    alt: 'Equipamentos de ponta',
  },
  {
    url: implantodontiaImg,
    alt: 'Ambiente acolhedor',
  },
  {
    url: odontopediatria2Img,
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

  const OrganicBlob = () => (
    <svg
      className="absolute opacity-20"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="oklch(0.80 0.06 130)"
        d="M42.7,-63.5C54.5,-54.8,62.5,-41.4,68.2,-26.8C73.9,-12.2,77.3,3.6,74.3,18.3C71.3,33,62,46.6,49.8,56.6C37.6,66.6,22.5,73,-0.1,73.2C-22.7,73.4,-45.4,67.4,-59.7,55.7C-74,44,-79.9,26.6,-80.5,9C-81.1,-8.6,-76.4,-26.4,-66.3,-40.5C-56.2,-54.6,-40.7,-65,-25.3,-72.3C-9.9,-79.6,5.5,-83.8,19.8,-81.4C34.1,-79,47.3,-70,42.7,-63.5Z"
        transform="translate(100 100)"
      />
    </svg>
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
        {activeTheme === 'organic' && (
          <>
            <div className="absolute top-20 left-10 w-96 h-96">
              <OrganicBlob />
            </div>
            <div className="absolute bottom-20 right-10 w-80 h-80">
              <OrganicBlob />
            </div>
          </>
        )}
        {activeTheme === 'bento' && (
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `
              linear-gradient(to right, oklch(0.94 0.01 220) 1px, transparent 1px),
              linear-gradient(to bottom, oklch(0.94 0.01 220) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }} />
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
                className={theme.iconColor}
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`${theme.titleClass} text-5xl md:text-6xl lg:text-7xl mb-6 max-w-5xl`}
              style={{ letterSpacing: '-0.02em' }}
            >
              O sorriso que você sempre sonhou, com a tecnologia que você merece.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`${theme.subtitleClass} text-xl md:text-2xl mb-12 max-w-3xl`}
            >
              Cuidado especializado em São Mateus para transformar sua saúde bucal com conforto e precisão.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button onClick={handleWhatsAppClick} className={theme.buttonClass}>
                <div className="flex items-center gap-3">
                  <WhatsappLogo size={24} weight="fill" />
                  <span>Agendar Avaliação via WhatsApp</span>
                </div>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <div className={theme.sectionClass}>
        {theme.backgroundPattern && activeTheme === 'glass' && (
          <div className={`absolute inset-0 ${theme.backgroundPattern} -z-10`} />
        )}
        {activeTheme === 'organic' && (
          <div className="absolute right-0 top-1/4 w-96 h-96 opacity-10">
            <OrganicBlob />
          </div>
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
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={activeTheme === 'bento' ? (index === 0 || index === 4 ? 'md:col-span-3' : 'md:col-span-2') : ''}
              >
                <div className={theme.cardClass}>
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className={theme.iconWrapperClass}>
                    <service.icon
                      size={32}
                      weight="duotone"
                      className={theme.iconColor}
                    />
                  </div>
                  <h3 className={`${theme.titleClass} text-2xl mb-3`}>{service.title}</h3>
                  <p className={`${theme.bodyClass} text-base`}>{service.description}</p>
                </div>
              </motion.div>
            ))}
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
              <Button onClick={handleWhatsAppClick} className={theme.buttonClass}>
                <div className="flex items-center gap-3">
                  <WhatsappLogo size={24} weight="fill" />
                  <span>Entre em Contato</span>
                </div>
              </Button>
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
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={theme.cardClass}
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
                </div>
              ))}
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
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div
                  className={
                    activeTheme === 'glass'
                      ? 'backdrop-blur-xl bg-white/20 rounded-3xl p-0 border border-white/50 shadow-2xl overflow-hidden'
                      : activeTheme === 'organic'
                      ? 'bg-white/90 backdrop-blur-sm rounded-[2.5rem] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] transition-all duration-500'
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
                      activeTheme === 'corporate'
                        ? 'from-[oklch(0.30_0.10_240)] via-[oklch(0.30_0.10_240)]/50 to-transparent'
                        : 'from-black/60 via-black/30 to-transparent'
                    } opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6`}>
                      <p className={`${theme.titleClass} text-white text-xl`}>
                        {image.alt}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className={theme.sectionClass}>
        <div className={theme.containerClass}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center py-16"
          >
            <h2 className={`${theme.titleClass} text-4xl md:text-5xl mb-6`}>
              Pronto para transformar seu sorriso?
            </h2>
            <p className={`${theme.subtitleClass} text-lg md:text-xl mb-8 max-w-2xl mx-auto`}>
              Agende sua avaliação e descubra como podemos ajudar você a conquistar o sorriso dos seus sonhos.
            </p>
            <Button onClick={handleWhatsAppClick} className={theme.buttonClass}>
              <div className="flex items-center gap-3">
                <WhatsappLogo size={24} weight="fill" />
                <span>Agendar Agora</span>
              </div>
            </Button>
          </motion.div>
        </div>
      </div>

      <footer className="bg-[oklch(0.15_0.02_220)] text-white py-8">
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
