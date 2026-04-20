import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Button, Card, CardMedia, CardContent, Typography, Box, Chip,
  Drawer, IconButton, List, ListItemButton, ListItemText,
  Paper, AppBar, Toolbar, Grid, Divider,
  ThemeProvider, createTheme, CssBaseline,
} from '@mui/material'
import {
  Palette as PaletteIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  Star as StarIcon,
  VerifiedUser as VerifiedUserIcon,
  AccessTime as AccessTimeIcon,
  PeopleAlt as PeopleAltIcon,
  AutoAwesome as AutoAwesomeIcon,
  Favorite as FavoriteIcon,
  ChildCare as ChildCareIcon,
  SentimentSatisfiedAlt as SmileyIcon,
  MedicalServices as ToothIcon,
  WhatsApp as WhatsAppIcon,
  ColorLens as ColorLensIcon,
  Layers as LayersIcon,
  Business as BusinessIcon,
  Spa as SpaIcon,
  GridView as GridViewIcon,
  BlurOn as BlurOnIcon,
  FormatQuote as FormatQuoteIcon,
} from '@mui/icons-material'

import Hero1 from '@/assets/images/Hero1.png'
import ortodontiaImg from '@/assets/images/ortodontia.png'
import implantodontiaImg from '@/assets/images/implantodontia.png'
import dentisticaImg from '@/assets/images/Dentistica.png'
import endodontiaImg from '@/assets/images/endodontia.png'
import odontopediatriaImg from '@/assets/images/odontopediatria.png'
import odontopediatria2Img from '@/assets/images/odontopediatria2.webp'

type ThemeId = 'bento' | 'glass' | 'corporate' | 'organic' | 'material'

const services = [
  { Icon: ToothIcon,       title: 'Ortodontia',     description: 'Alinhamento invisível e aparelhos modernos. Recupere a estética e a função mastigatória com discrição.',                                  image: ortodontiaImg },
  { Icon: AutoAwesomeIcon, title: 'Implantodontia', description: 'A solução definitiva para a perda de dentes. Implantes de alta tecnologia com recuperação rápida e segura.',                             image: implantodontiaImg },
  { Icon: SmileyIcon,      title: 'Dentística',     description: 'A arte de restaurar sorrisos. Clareamentos, facetas e resinas que devolvem o brilho natural dos seus dentes.',                          image: dentisticaImg },
  { Icon: FavoriteIcon,    title: 'Endodontia',     description: 'Tratamento de canal humanizado. Tecnologia de ponta para eliminar a dor e preservar seu dente natural.',                                image: endodontiaImg },
  { Icon: ChildCareIcon,   title: 'Odontopediatria', description: 'A primeira experiência precisa ser mágica. Cuidado lúdico e especializado para os pequenos crescerem com sorrisos saudáveis.',         image: odontopediatriaImg },
]

const stats = [
  { number: '15+',    label: 'Anos de Experiência',      Icon: AccessTimeIcon },
  { number: '5.000+', label: 'Pacientes Atendidos',      Icon: PeopleAltIcon },
  { number: '98%',    label: 'Taxa de Satisfação',       Icon: StarIcon },
  { number: 'ISO',    label: 'Certificação de Qualidade', Icon: VerifiedUserIcon },
]

const galleryImages = [
  { url: Hero1,            alt: 'Consultório moderno' },
  { url: ortodontiaImg,    alt: 'Equipamentos de ponta' },
  { url: implantodontiaImg, alt: 'Ambiente acolhedor' },
  { url: odontopediatria2Img, alt: 'Atendimento especializado' },
]

const WA_BTN_STYLE = { backgroundColor: '#25D366', '&:hover': { backgroundColor: '#1fba58' }, borderRadius: '14px', px: 3, py: 1.5, fontWeight: 700, gap: 1 }

// ─────────────────────────────────────────────
// THEME: BENTO GRID
// ─────────────────────────────────────────────
function BentoTheme({ onWhatsApp }: { onWhatsApp: () => void }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f7', fontFamily: 'Inter, sans-serif' }}>
      {/* Hero */}
      <Box sx={{ bgcolor: 'white', borderBottom: '1px solid #f0f0f0' }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3, py: { xs: 8, md: 10 } }}>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Chip
                  icon={<ToothIcon sx={{ fontSize: 14 }} />}
                  label="Clínica Odontológica · Parnaíba"
                  size="small"
                  sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 700, mb: 3, textTransform: 'uppercase', letterSpacing: 1 }}
                />
                <Typography variant="h2" sx={{ fontWeight: 800, color: '#1a1a1a', lineHeight: 1.08, letterSpacing: '-1px', mb: 2.5, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                  O sorriso que<br />você sempre sonhou.
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b7280', fontSize: '1.1rem', mb: 4, lineHeight: 1.7, maxWidth: 420 }}>
                  Tecnologia de ponta e cuidado especializado para transformar sua saúde bucal com conforto e precisão.
                </Typography>
                <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp} sx={WA_BTN_STYLE}>
                  Agendar via WhatsApp
                </Button>
              </motion.div>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
                <Box sx={{ borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
                  <img src={Hero1} alt="Clínica" style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }} />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Bento Grid */}
      <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3, py: 8 }}>
        <Box sx={{ mb: 5 }}>
          <Typography variant="overline" sx={{ color: '#9ca3af', letterSpacing: 3, fontWeight: 700 }}>Especialidades</Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#111', mt: 0.5, fontSize: { xs: '2rem', md: '2.75rem' } }}>
            Tudo que você precisa,<br />em um só lugar.
          </Typography>
        </Box>
                {/* Row 1: 4 + 3 + 3 + 2 = 12 */}
        <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
          {/* Large card md:4 */}
          <Grid size={{ xs: 12, md: 4 }}>
            <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <Card sx={{ borderRadius: '1.5rem', overflow: 'hidden', height: '100%', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0', '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }, transition: 'box-shadow .3s' }}>
                <CardMedia component="img" image={services[0].image} alt={services[0].title} sx={{ height: 160, objectFit: 'cover' }} />
                <CardContent sx={{ p: 2.5 }}>
                  {React.createElement(services[0].Icon, { sx: { color: '#2e7d32', fontSize: 26, mb: 1 } })}
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>{services[0].title}</Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280', lineHeight: 1.6 }}>{services[0].description}</Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
          {[services[1], services[2]].map((s, i) => { const Icon = s.Icon; return (
            <Grid size={{ xs: 6, md: 3 }} key={s.title}>
              <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i + 1) * 0.08 }}>
                <Card sx={{ borderRadius: '1.5rem', overflow: 'hidden', height: '100%', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0', '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }, transition: 'box-shadow .3s' }}>
                  <CardMedia component="img" image={s.image} alt={s.title} sx={{ height: 160, objectFit: 'cover' }} />
                  <CardContent sx={{ p: 2 }}>
                    <Icon sx={{ color: '#2e7d32', fontSize: 22, mb: 0.5 }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>{s.title}</Typography>
                    <Typography variant="caption" sx={{ color: '#9ca3af', lineHeight: 1.5, display: 'block' }}>{s.description}</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          )})}
          <Grid size={{ xs: 12, md: 2 }}>
            <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
              <Paper sx={{ borderRadius: '1.5rem', bgcolor: '#111827', p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Typography variant="overline" sx={{ color: '#9ca3af', letterSpacing: 2, fontSize: '0.6rem' }}>Experiência</Typography>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, color: 'white', lineHeight: 1 }}>15+</Typography>
                  <Typography variant="body2" sx={{ color: '#d1d5db', fontSize: '0.75rem', mt: 0.5 }}>Anos em Parnaíba.</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.3, mt: 2 }}>
                  {[...Array(5)].map((_, j) => <StarIcon key={j} sx={{ color: '#facc15', fontSize: 13 }} />)}
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
        {/* Row 2: 3 + 3 + 6 = 12 */}
        <Grid container spacing={1.5}>
          {[services[3], services[4]].map((s, i) => { const Icon = s.Icon; return (
            <Grid size={{ xs: 6, md: 3 }} key={s.title}>
              <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
                <Card sx={{ borderRadius: '1.5rem', overflow: 'hidden', height: '100%', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0', '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }, transition: 'box-shadow .3s' }}>
                  <CardMedia component="img" image={s.image} alt={s.title} sx={{ height: 160, objectFit: 'cover' }} />
                  <CardContent sx={{ p: 2 }}>
                    <Icon sx={{ color: '#2e7d32', fontSize: 22, mb: 0.5 }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>{s.title}</Typography>
                    <Typography variant="caption" sx={{ color: '#9ca3af', lineHeight: 1.5, display: 'block' }}>{s.description}</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          )})}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              <Paper sx={{ borderRadius: '1.5rem', bgcolor: '#25D366', p: 4, height: '100%', display: 'flex', alignItems: 'center', gap: 4 }}>
                <WhatsAppIcon sx={{ color: 'white', fontSize: 56, flexShrink: 0 }} />
                <Box>
                  <Typography variant="h5" sx={{ color: 'white', fontWeight: 700, mb: 0.5 }}>Agende agora</Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mb: 2.5 }}>Resposta em minutos via WhatsApp. Sem filas, sem espera.</Typography>
                  <Button variant="contained" onClick={onWhatsApp} sx={{ bgcolor: 'white', color: '#25D366', fontWeight: 700, borderRadius: '12px', px: 3, '&:hover': { bgcolor: '#e8fef0' } }}>Falar conosco →</Button>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Box>

      {/* Gallery */}
      <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3, pb: 8 }}>
        <Typography variant="overline" sx={{ color: '#9ca3af', letterSpacing: 3, fontWeight: 700 }}>Nossa Estrutura</Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#111', mt: 0.5, mb: 3 }}>Ambiente moderno e acolhedor.</Typography>
        <Grid container spacing={1.5}>
          {galleryImages.map((img, i) => (
            <Grid size={{ xs: 6, md: 3 }} key={i}>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Box sx={{ borderRadius: '1.25rem', overflow: 'hidden', aspectRatio: '1', '&:hover img': { transform: 'scale(1.05)' } }}>
                  <img src={img.url} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }} />
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ bgcolor: '#111827', color: 'white', py: 4, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: '#9ca3af' }}>© 2024 Clínica Odontológica Parnaíba. Todos os direitos reservados.</Typography>
      </Box>
    </Box>
  )
}

// ─────────────────────────────────────────────
// THEME: GLASSMORPHISM
// ─────────────────────────────────────────────
function GlassTheme({ onWhatsApp }: { onWhatsApp: () => void }) {
  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #f1f5f9 100%)' }}>
      {/* 3D White Spheres */}
      {[
        { top: '-8%', left: '-5%', w: 600, gradient: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95) 0%, rgba(240,240,245,0.7) 50%, rgba(220,220,230,0.4) 100%)', shadow: '0 40px 80px rgba(100,100,120,0.15), inset -10px -10px 30px rgba(200,200,210,0.3), inset 10px 10px 30px rgba(255,255,255,0.8)' },
        { top: '25%', right: '-8%', w: 500, gradient: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,1) 0%, rgba(245,245,250,0.75) 50%, rgba(225,225,235,0.45) 100%)', shadow: '0 35px 70px rgba(100,100,120,0.12), inset -8px -8px 25px rgba(200,200,210,0.25), inset 8px 8px 25px rgba(255,255,255,0.9)' },
        { bottom: '-10%', left: '28%', w: 700, gradient: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.9) 0%, rgba(238,238,245,0.65) 50%, rgba(215,215,225,0.35) 100%)', shadow: '0 50px 100px rgba(100,100,120,0.18), inset -12px -12px 35px rgba(200,200,210,0.35), inset 12px 12px 35px rgba(255,255,255,0.7)' },
        { top: '55%', left: '8%', w: 350, gradient: 'radial-gradient(circle at 40% 40%, rgba(255,255,255,1) 0%, rgba(248,248,252,0.8) 50%, rgba(230,230,240,0.5) 100%)', shadow: '0 25px 50px rgba(100,100,120,0.1), inset -6px -6px 20px rgba(200,200,210,0.2), inset 6px 6px 20px rgba(255,255,255,1)' },
      ].map((orb, i) => (
        <Box key={i} sx={{ position: 'fixed', width: orb.w, height: orb.w, borderRadius: '50%', pointerEvents: 'none', zIndex: 0, background: orb.gradient, boxShadow: orb.shadow, filter: 'blur(1px)', ...orb }} />
      ))}

      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: '80rem', mx: 'auto', px: 3, pt: 12, pb: 8 }}>
        <Grid container spacing={5} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Chip label="Clínica Odontológica · Parnaíba" icon={<ToothIcon sx={{ fontSize: 14, color: '#3b82f6 !important' }} />}
                sx={{ bgcolor: 'rgba(59,130,246,0.1)', color: '#1e40af', border: '1px solid rgba(59,130,246,0.3)', backdropFilter: 'blur(10px)', mb: 3, textTransform: 'uppercase', letterSpacing: 2, fontWeight: 700, fontSize: '0.7rem' }} />
              <Typography variant="h2" sx={{ fontWeight: 800, color: '#0f172a', lineHeight: 1.1, letterSpacing: '-1px', mb: 2.5, fontSize: { xs: '2.5rem', md: '3.5rem' }, textShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                O sorriso que você<br />sempre sonhou.
              </Typography>
              <Typography sx={{ color: '#475569', fontSize: '1.1rem', mb: 4, lineHeight: 1.7, maxWidth: 420 }}>
                Tecnologia de ponta e cuidado especializado para transformar sua saúde bucal com conforto e precisão.
              </Typography>
              <Button variant="outlined" startIcon={<WhatsAppIcon sx={{ color: '#22c55e' }} />} onClick={onWhatsApp}
                sx={{ background: 'rgba(255,255,255,0.7)', border: '1.5px solid rgba(59,130,246,0.3)', backdropFilter: 'blur(20px)', color: '#1e40af', fontWeight: 700, borderRadius: '16px', px: 4, py: 1.5, boxShadow: '0 8px 24px rgba(59,130,246,0.15)', '&:hover': { background: 'rgba(255,255,255,0.9)', transform: 'scale(1.04)', borderColor: 'rgba(59,130,246,0.5)' }, transition: 'all 0.3s' }}>
                Agendar via WhatsApp
              </Button>
            </motion.div>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <Box sx={{ position: 'relative' }}>
                <Box sx={{ borderRadius: '2.5rem', overflow: 'hidden', border: '1.5px solid rgba(100,116,139,0.15)', boxShadow: '0 32px 80px rgba(15,23,42,0.12), 0 8px 16px rgba(59,130,246,0.08)' }}>
                  <img src={Hero1} alt="Clínica" style={{ width: '100%', height: 460, objectFit: 'cover', display: 'block' }} />
                  <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
                </Box>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', bottom: -16, left: -16 }}>
                  <Paper sx={{ background: 'rgba(255,255,255,0.85)', border: '1px solid rgba(59,130,246,0.2)', backdropFilter: 'blur(20px)', px: 2.5, py: 1.5, borderRadius: '16px', display: 'flex', alignItems: 'center', gap: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e', animation: 'pulse 2s infinite' }} />
                    <Typography sx={{ color: '#0f172a', fontSize: '0.875rem', fontWeight: 500 }}>Atendendo hoje</Typography>
                  </Paper>
                </motion.div>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: '80rem', mx: 'auto', px: 3, py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="overline" sx={{ color: '#3b82f6', letterSpacing: 4, fontWeight: 700 }}>Especialidades</Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#0f172a', mt: 0.5 }}>Tratamentos de excelência</Typography>
        </Box>
        {/* Row 1: 3 cards × md:4 = 12 */}
        <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
          {services.slice(0, 3).map((s, i) => {
            const Icon = s.Icon
            return (
              <Grid size={{ xs: 12, sm: 4 }} key={s.title}>
                <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                  <Card sx={{ borderRadius: '1.75rem', overflow: 'hidden', background: 'rgba(255,255,255,0.92)', border: '2px solid rgba(148,163,184,0.3)', backdropFilter: 'blur(24px)', boxShadow: '0 8px 32px rgba(15,23,42,0.12)', height: '100%', '&:hover .svc-img': { transform: 'scale(1.05)' }, '&:hover': { boxShadow: '0 12px 40px rgba(59,130,246,0.2)', border: '2px solid rgba(59,130,246,0.4)' }, transition: 'all .3s' }}>
                    <Box sx={{ overflow: 'hidden', height: 176 }}>
                      <img className="svc-img" src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }} />
                    </Box>
                    <CardContent sx={{ p: 3 }}>
                      <Icon sx={{ color: '#2563eb', fontSize: 28, mb: 1 }} />
                      <Typography variant="h6" sx={{ color: '#0f172a', fontWeight: 700, mb: 0.75 }}>{s.title}</Typography>
                      <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>{s.description}</Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            )
          })}
        </Grid>
        {/* Row 2: 2 cards × md:6 = 12 */}
        <Grid container spacing={2.5}>
          {services.slice(3).map((s, i) => {
            const Icon = s.Icon
            return (
              <Grid size={{ xs: 12, sm: 6 }} key={s.title}>
                <motion.div style={{ height: '100%' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i + 3) * 0.1 }}>
                  <Card sx={{ borderRadius: '1.75rem', overflow: 'hidden', background: 'rgba(255,255,255,0.92)', border: '2px solid rgba(148,163,184,0.3)', backdropFilter: 'blur(24px)', boxShadow: '0 8px 32px rgba(15,23,42,0.12)', display: 'flex', minHeight: 220, '&:hover .svc-img': { transform: 'scale(1.05)' }, '&:hover': { boxShadow: '0 12px 40px rgba(59,130,246,0.2)', border: '2px solid rgba(59,130,246,0.4)' }, transition: 'all .3s' }}>
                    <Box sx={{ overflow: 'hidden', width: 200, flexShrink: 0 }}>
                      <img className="svc-img" src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }} />
                    </Box>
                    <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <Icon sx={{ color: '#2563eb', fontSize: 28, mb: 1 }} />
                      <Typography variant="h6" sx={{ color: '#0f172a', fontWeight: 700, mb: 0.75 }}>{s.title}</Typography>
                      <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>{s.description}</Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            )
          })}
        </Grid>
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: '80rem', mx: 'auto', px: 3, pb: 12 }}>
        <Grid container spacing={2}>
          {stats.map((stat, i) => (
            <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Paper sx={{ background: 'rgba(255,255,255,0.9)', border: '2px solid rgba(59,130,246,0.2)', backdropFilter: 'blur(20px)', borderRadius: '1.5rem', py: 4, textAlign: 'center', boxShadow: '0 4px 16px rgba(15,23,42,0.08)' }}>
                  <stat.Icon sx={{ color: '#2563eb', fontSize: 28, mb: 1 }} />
                  <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mb: 0.5 }}>{stat.number}</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>{stat.label}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box component="footer" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 4, borderTop: '1px solid rgba(100,116,139,0.15)', bgcolor: 'rgba(248,250,252,0.5)' }}>
        <Typography variant="body2" sx={{ color: '#64748b' }}>© 2024 Clínica Odontológica Parnaíba. Todos os direitos reservados.</Typography>
      </Box>
    </Box>
  )
}

// ─────────────────────────────────────────────
// THEME: CORPORATE TRUST
// ─────────────────────────────────────────────
function CorporateTheme({ onWhatsApp }: { onWhatsApp: () => void }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'white', fontFamily: "'Playfair Display', Georgia, serif" }}>
      {/* Top bar */}
      <Box sx={{ bgcolor: '#0a1628' }}>
        <Box sx={{ maxWidth: '72rem', mx: 'auto', px: 4, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" sx={{ color: '#9ca3af', fontFamily: 'Inter' }}>Seg–Sex: 08h–18h  |  Sáb: 08h–13h</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <VerifiedUserIcon sx={{ color: '#60a5fa', fontSize: 13 }} />
            <Typography variant="caption" sx={{ color: '#9ca3af', fontFamily: 'Inter' }}>CRO-SP Registrada</Typography>
          </Box>
        </Box>
      </Box>

      {/* Hero */}
      <Box sx={{ bgcolor: '#0f2044' }}>
        <Box sx={{ maxWidth: '72rem', mx: 'auto', px: 4, py: { xs: 8, md: 10 } }}>
          <Grid container spacing={8} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
                  <Box sx={{ width: 4, height: 40, bgcolor: '#60a5fa', borderRadius: 1 }} />
                  <Typography variant="overline" sx={{ color: '#93c5fd', letterSpacing: 4, fontFamily: 'Inter' }}>Odontologia de Excelência</Typography>
                </Box>
                <Typography variant="h2" sx={{ fontWeight: 700, color: 'white', lineHeight: 1.15, mb: 3, fontSize: { xs: '2.25rem', md: '3rem' } }}>
                  Saúde bucal com a confiança que você merece.
                </Typography>
                <Typography sx={{ color: '#d1d5db', lineHeight: 1.8, mb: 4, fontFamily: 'Inter' }}>
                  Mais de 15 anos cuidando de sorrisos em Parnaíba com protocolos clínicos rigorosos, profissionais certificados e tecnologia de diagnóstico digital.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
                    sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' }, fontFamily: 'Inter', letterSpacing: 2, fontWeight: 700, borderRadius: 0, px: 3.5, py: 1.75, textTransform: 'uppercase', fontSize: '0.8rem' }}>
                    Agendar Consulta
                  </Button>
                  <Button variant="outlined" sx={{ borderColor: '#6b7280', color: '#d1d5db', '&:hover': { borderColor: '#d1d5db', color: 'white' }, fontFamily: 'Inter', letterSpacing: 2, borderRadius: 0, px: 3.5, py: 1.75, textTransform: 'uppercase', fontSize: '0.8rem' }}>
                    Saiba Mais
                  </Button>
                </Box>
              </motion.div>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
                <Box sx={{ position: 'relative' }}>
                  <img src={Hero1} alt="Clínica" style={{ width: '100%', height: 460, objectFit: 'cover', display: 'block', filter: 'brightness(0.9) saturate(0.9)' }} />
                  <Paper sx={{ position: 'absolute', bottom: 0, right: 0, bgcolor: '#2563eb', borderRadius: 0, p: 2.5 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'white' }}>15+</Typography>
                    <Typography variant="caption" sx={{ color: '#bfdbfe', textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'Inter', display: 'block' }}>Anos de<br />Experiência</Typography>
                  </Paper>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Stats bar */}
      <Box sx={{ bgcolor: '#2563eb' }}>
        <Box sx={{ maxWidth: '72rem', mx: 'auto', px: 4, py: 3 }}>
          <Grid container>
            {stats.map((s, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={s.label}>
                <Box sx={{ textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.2)' : 'none' }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: 'white' }}>{s.number}</Typography>
                  <Typography variant="caption" sx={{ color: '#bfdbfe', textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'Inter' }}>{s.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* Services */}
      <Box sx={{ bgcolor: '#f8f9fc', py: 12 }}>
        <Box sx={{ maxWidth: '72rem', mx: 'auto', px: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 6 }}>
            <Box>
              <Typography variant="overline" sx={{ color: '#2563eb', letterSpacing: 3, fontFamily: 'Inter', fontWeight: 700 }}>Nossos Serviços</Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, color: '#0f2044', mt: 0.5 }}>Especialidades Clínicas</Typography>
            </Box>
          </Box>
          <Grid container spacing={3}>
            {services.map((s, i) => (
              <Grid size={{ xs: 12, md: 6 }} key={s.title}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Card sx={{ display: 'flex', borderRadius: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderLeft: '4px solid #2563eb', '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }, transition: 'box-shadow .3s' }}>
                    <CardMedia component="img" image={s.image} alt={s.title} sx={{ width: 112, objectFit: 'cover', flexShrink: 0 }} />
                    <CardContent sx={{ p: 2.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                        <s.Icon sx={{ color: '#2563eb', fontSize: 18 }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f2044' }}>{s.title}</Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: '#6b7280', lineHeight: 1.6, fontFamily: 'Inter' }}>{s.description}</Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* About + Gallery */}
      <Box sx={{ py: 12 }}>
        <Box sx={{ maxWidth: '72rem', mx: 'auto', px: 4 }}>
          <Grid container spacing={8} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Grid container spacing={1.5}>
                {galleryImages.map((img, i) => (
                  <Grid size={{ xs: 6 }} key={i}>
                    <Box sx={{ overflow: 'hidden', aspectRatio: '1', '&:hover img': { transform: 'scale(1.05)' } }}>
                      <img src={img.url} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }} />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <Typography variant="overline" sx={{ color: '#2563eb', letterSpacing: 3, fontFamily: 'Inter', fontWeight: 700 }}>Sobre a Clínica</Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#0f2044', mt: 0.75, mb: 3, fontSize: { xs: '1.875rem', md: '2.25rem' } }}>
                  Comprometidos com sua saúde bucal.
                </Typography>
                <Typography sx={{ color: '#4b5563', lineHeight: 1.8, mb: 2.5, fontFamily: 'Inter' }}>
                  Mais que uma clínica, um centro de excelência. Unimos profissionais qualificados e infraestrutura digital para um diagnóstico preciso e tratamento humanizado.
                </Typography>
                <Paper sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, p: 2.5, bgcolor: '#f8f9fc', borderRadius: 0, borderLeft: '4px solid #2563eb', mb: 4, boxShadow: 'none' }}>
                  <VerifiedUserIcon sx={{ color: '#2563eb', mt: 0.3, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: '#4b5563', fontFamily: 'Inter' }}>Clínica registrada no CRO-SP e certificada pelas normas de biossegurança ANVISA.</Typography>
                </Paper>
                <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
                  sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' }, fontFamily: 'Inter', letterSpacing: 2, fontWeight: 700, borderRadius: 0, px: 3.5, py: 1.75, textTransform: 'uppercase', fontSize: '0.8rem' }}>
                  Entre em Contato
                </Button>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>

      <Box sx={{ bgcolor: '#0a1628', py: 5 }}>
        <Box sx={{ maxWidth: '72rem', mx: 'auto', px: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography sx={{ fontWeight: 700, color: 'white', fontFamily: "'Playfair Display', Georgia, serif" }}>Clínica Odontológica Parnaíba</Typography>
            <Typography variant="caption" sx={{ color: '#6b7280', fontFamily: 'Inter' }}>CRO-SP Registrada · Desde 2009</Typography>
          </Box>
          <Typography variant="caption" sx={{ color: '#6b7280', fontFamily: 'Inter' }}>© 2024 Todos os direitos reservados.</Typography>
        </Box>
      </Box>
    </Box>
  )
}

// ─────────────────────────────────────────────
// THEME: ORGANIC WELLNESS
// ─────────────────────────────────────────────
function OrganicTheme({ onWhatsApp }: { onWhatsApp: () => void }) {
  const BlobSvg = ({ style, color }: { style: React.CSSProperties; color: string }) => (
    <Box component="svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"
      sx={{ position: 'absolute', pointerEvents: 'none', ...style }}>
      <path fill={color} d="M79.2,-88.7C97.1,-67.8,101.2,-39.2,100.2,-12.6C99.2,14.1,93.1,38.8,79.2,57.8C65.3,76.8,43.5,90.1,18.2,97.5C-7.1,105,-35.9,106.6,-57.5,96.3C-79.1,86,-93.6,63.8,-101.5,39.4C-109.5,15,-110.9,-11.5,-103.2,-35.2C-95.4,-58.8,-78.5,-79.5,-58,-92.7C-37.5,-106,-13.8,-111.8,11.2,-111.1C36.1,-110.3,61.4,-109.6,79.2,-88.7Z" transform="translate(200 200)" />
    </Box>
  )

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f9f6f1' }}>
      {/* Hero */}
      <Box sx={{ bgcolor: '#f0ece4', position: 'relative', overflow: 'hidden' }}>
        <BlobSvg color="#c5b89a" style={{ width: 500, height: 500, top: -128, right: -80, opacity: 0.3 }} />
        <BlobSvg color="#8fad88" style={{ width: 400, height: 400, bottom: -100, left: -80, opacity: 0.2 }} />
        <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3, py: { xs: 8, md: 10 }, position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <Chip label="🌿 Saúde Natural · Parnaíba" sx={{ bgcolor: '#d4e8cf', color: '#3d6b38', fontWeight: 500, mb: 3, borderRadius: '20px' }} />
                <Typography variant="h2" sx={{ fontWeight: 600, color: '#2d3b2a', lineHeight: 1.15, letterSpacing: '-0.5px', mb: 2.5, fontSize: { xs: '2.25rem', md: '3.25rem' } }}>
                  Cuide do seu sorriso<br />com equilíbrio e<br />naturalidade.
                </Typography>
                <Typography sx={{ color: '#6b7b62', lineHeight: 1.8, mb: 4, maxWidth: 420 }}>
                  Uma abordagem gentil e especializada para cuidar da sua saúde bucal — porque bem-estar começa pelo seu sorriso.
                </Typography>
                <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
                  sx={{ bgcolor: '#4a7c59', '&:hover': { bgcolor: '#3d6b4a' }, borderRadius: '50px', px: 4, py: 1.75, fontWeight: 700, boxShadow: '0 8px 32px rgba(74,124,89,0.3)', '&:hover': { transform: 'scale(1.03)', boxShadow: '0 12px 40px rgba(74,124,89,0.35)' }, transition: 'all .3s' }}>
                  Agendar Consulta
                </Button>
              </motion.div>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
                <Box sx={{ position: 'relative' }}>
                  <Box sx={{ borderRadius: '60% 40% 55% 45% / 45% 55% 45% 55%', overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.12)' }}>
                    <img src={Hero1} alt="Clínica" style={{ width: '100%', height: 460, objectFit: 'cover', display: 'block', filter: 'saturate(0.85) brightness(1.05)' }} />
                  </Box>
                  <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ position: 'absolute', top: -16, left: -16 }}>
                    <Paper sx={{ width: 64, height: 64, borderRadius: '50%', bgcolor: '#d4e8cf', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>🌿</Paper>
                  </motion.div>
                  <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    style={{ position: 'absolute', bottom: -16, right: -16 }}>
                    <Paper sx={{ px: 2.5, py: 1.5, borderRadius: '16px', border: '1px solid #e0d9cd', display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e' }} />
                      <Typography variant="caption" sx={{ color: '#4a7c59', fontWeight: 500 }}>Agenda aberta hoje</Typography>
                    </Paper>
                  </motion.div>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Services */}
      <Box sx={{ py: 12, position: 'relative', overflow: 'hidden' }}>
        <BlobSvg color="#a8c5a2" style={{ width: 600, height: 600, top: -150, right: -100, opacity: 0.12 }} />
        <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3, position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography variant="overline" sx={{ color: '#8fad88', letterSpacing: 4 }}>Cuidados Especializados</Typography>
            <Typography variant="h3" sx={{ fontWeight: 600, color: '#2d3b2a', mt: 0.5 }}>Tratamentos<br />que cuidam de você.</Typography>
          </Box>
          <Grid container spacing={3}>
            {services.map((s, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={s.title}>
                <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                  <Card sx={{ borderRadius: '2.5rem', overflow: 'hidden', border: '1px solid #e8e0d5', boxShadow: '0 4px 24px rgba(0,0,0,0.05)', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.08)' }, transition: 'all .5s' }}>
                    <Box sx={{ overflow: 'hidden', height: 192, '&:hover img': { transform: 'scale(1.05)' } }}>
                      <img src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s', display: 'block', filter: 'saturate(0.8)' }} />
                    </Box>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: '#d4e8cf', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.5 }}>
                        <s.Icon sx={{ color: '#4a7c59', fontSize: 24 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#2d3b2a', mb: 0.75 }}>{s.title}</Typography>
                      <Typography variant="body2" sx={{ color: '#7d8c74', lineHeight: 1.7 }}>{s.description}</Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* Stats */}
      <Box sx={{ bgcolor: '#e8f0e4', py: 8 }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3 }}>
          <Grid container spacing={3}>
            {stats.map((s, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={s.label}>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Box sx={{ width: 56, height: 56, borderRadius: '50%', bgcolor: '#c5d9c2', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 1.5 }}>
                      <s.Icon sx={{ color: '#4a7c59', fontSize: 26 }} />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#2d3b2a', mb: 0.5 }}>{s.number}</Typography>
                    <Typography variant="caption" sx={{ color: '#7d8c74' }}>{s.label}</Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* CTA */}
      <Box sx={{ bgcolor: '#e8f0e4', py: 12, px: 3 }}>
        <Box sx={{ maxWidth: 600, mx: 'auto', textAlign: 'center' }}>
          <Typography variant="h2" sx={{ fontSize: '2rem', mb: 1 }}>🌸</Typography>
          <Typography variant="h3" sx={{ fontWeight: 600, color: '#2d3b2a', mb: 2, fontSize: { xs: '1.875rem', md: '2.5rem' } }}>
            Comece sua jornada<br />para um sorriso saudável.
          </Typography>
          <Typography sx={{ color: '#7d8c74', mb: 4, lineHeight: 1.8 }}>Agende uma avaliação sem compromisso e descubra o cuidado que você merece.</Typography>
          <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
            sx={{ bgcolor: '#4a7c59', '&:hover': { bgcolor: '#3d6b4a', transform: 'scale(1.03)' }, borderRadius: '50px', px: 5, py: 2, fontWeight: 700, boxShadow: '0 8px 32px rgba(74,124,89,0.3)', transition: 'all .3s' }}>
            Agendar Consulta
          </Button>
        </Box>
      </Box>

      <Box component="footer" sx={{ textAlign: 'center', py: 4, bgcolor: '#f0ece4', borderTop: '1px solid #ddd5c8' }}>
        <Typography variant="body2" sx={{ color: '#9ea890' }}>© 2024 Clínica Odontológica Parnaíba. Todos os direitos reservados.</Typography>
      </Box>
    </Box>
  )
}

// ─────────────────────────────────────────────
// THEME: MATERIAL DESIGNER
// Material Design 3 (You) – deep purple + teal
// ─────────────────────────────────────────────
const materialTheme = createTheme({
  palette: {
    mode: 'light',
    primary:   { main: '#1976D2', light: '#42A5F5', dark: '#1565C0' },
    secondary: { main: '#0288D1', light: '#4FC3F7' },
    error:     { main: '#B3261E' },
    background:{ default: '#FFFFFF', paper: '#FFFFFF' },
    text:      { primary: '#1C1B1F', secondary: '#49454F' },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h1: { fontWeight: 400, letterSpacing: '-0.5px' },
    h2: { fontWeight: 400 },
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: '0.1px' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 50, paddingLeft: 24, paddingRight: 24, paddingTop: 10, paddingBottom: 10 },
        contained: { boxShadow: '0 1px 2px rgba(0,0,0,0.3), 0 1px 3px 1px rgba(0,0,0,0.15)' },
      },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 12, boxShadow: '0 1px 2px rgba(0,0,0,0.3), 0 2px 6px 2px rgba(0,0,0,0.15)' } },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 12 } },
    },
  },
})

function MaterialTheme({ onWhatsApp }: { onWhatsApp: () => void }) {
  return (
    <ThemeProvider theme={materialTheme}>
      <CssBaseline />
      {/* MD3 AppBar */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#FFFFFF', borderBottom: '1px solid #E3F2FD', color: 'text.primary' }}>
        <Toolbar sx={{ maxWidth: '80rem', mx: 'auto', width: '100%', px: { xs: 2, md: 3 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
            <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#1976D2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ToothIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 500, color: '#1C1B1F', letterSpacing: 0 }}>Clínica Parnaíba</Typography>
          </Box>
          <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
            sx={{ bgcolor: '#1976D2', '&:hover': { bgcolor: '#1565C0' } }}>
            Agendar
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero – MD3 surface with tonal fills */}
      <Box sx={{ background: 'linear-gradient(180deg, #E3F2FD 0%, #FFFFFF 100%)', pt: { xs: 8, md: 12 }, pb: { xs: 8, md: 14 } }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto', px: { xs: 2, md: 4 } }}>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                <Chip label="Material Design 3 · You" icon={<ColorLensIcon sx={{ fontSize: '1rem !important', color: '#1976D2 !important' }} />}
                  sx={{ bgcolor: '#BBDEFB', color: '#1565C0', fontWeight: 500, mb: 3, borderRadius: '8px', border: '1px solid #90CAF9' }} />
                <Typography variant="h2" sx={{ fontWeight: 400, color: '#1C1B1F', lineHeight: 1.2, mb: 2.5, fontSize: { xs: '2.5rem', md: '3.5rem' }, letterSpacing: '-0.5px' }}>
                  O sorriso que você<br /><Box component="span" sx={{ color: '#1976D2', fontWeight: 600 }}>sempre sonhou.</Box>
                </Typography>
                <Typography variant="body1" sx={{ color: '#49454F', lineHeight: 1.7, mb: 4, maxWidth: 420 }}>
                  Tecnologia de ponta e cuidado especializado para transformar sua saúde bucal com conforto e precisão.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
                    sx={{ bgcolor: '#1976D2', '&:hover': { bgcolor: '#1565C0' }, py: 1.5, px: 4 }}>
                    Agendar via WhatsApp
                  </Button>
                  <Button variant="outlined" sx={{ borderColor: '#1976D2', color: '#1976D2', py: 1.5, px: 4 }}>
                    Conhecer Especialidades
                  </Button>
                </Box>
              </motion.div>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
                <Box sx={{ position: 'relative' }}>
                  <Box sx={{ borderRadius: '28px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.3), 0 8px 16px rgba(103,80,164,0.15)' }}>
                    <img src={Hero1} alt="Clínica" style={{ width: '100%', height: 460, objectFit: 'cover', display: 'block' }} />
                  </Box>
                  {/* MD3 tonal badge */}
                  <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ position: 'absolute', bottom: 20, left: 20 }}>
                    <Paper elevation={3} sx={{ borderRadius: '16px', px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: '#BBDEFB' }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#1976D2' }} />
                      <Typography variant="body2" sx={{ color: '#0D47A1', fontWeight: 500 }}>Atendendo hoje · 08h–18h</Typography>
                    </Paper>
                  </motion.div>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* MD3 info banner */}
      <Box sx={{ bgcolor: '#E3F2FD', borderTop: '1px solid #BBDEFB', borderBottom: '1px solid #BBDEFB', py: 3 }}>
        <Box sx={{ maxWidth: '70rem', mx: 'auto', px: 3, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <LayersIcon sx={{ color: '#1976D2', fontSize: 20 }} />
          <Typography variant="body2" sx={{ color: '#49454F', fontWeight: 500 }}>Material Design 3 (You) —</Typography>
          <Typography variant="body2" sx={{ color: '#79747E' }}>Elevação dinâmica · Tokens de cor · Tipografia Roboto · Componentes adaptativos</Typography>
        </Box>
      </Box>

      {/* Services — MD3 Cards */}
      <Box sx={{ py: 10, px: 3 }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto' }}>
          <Box sx={{ mb: 6 }}>
            <Typography variant="overline" sx={{ color: '#1976D2', letterSpacing: 3, fontWeight: 600 }}>Especialidades</Typography>
            <Typography variant="h3" sx={{ fontWeight: 400, color: '#1C1B1F', mt: 0.5, fontSize: { xs: '2rem', md: '2.75rem' } }}>
              Tratamentos especializados
            </Typography>
          </Box>
          <Grid container spacing={2.5}>
            {services.map((s, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={s.title}>
                <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.08 }}>
                  <Card sx={{ height: '100%', borderRadius: '28px', overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.3), 0 2px 6px 2px rgba(25,118,210,0.1)', '&:hover': { boxShadow: '0 4px 8px rgba(0,0,0,0.3), 0 6px 16px rgba(25,118,210,0.18)', transform: 'translateY(-2px)' }, transition: 'all .3s' }}>
                    <Box sx={{ overflow: 'hidden', height: 180, '&:hover img': { transform: 'scale(1.04)' } }}>
                      <img src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .5s', display: 'block' }} />
                    </Box>
                    {/* MD3 tonal surface on image bottom */}
                    <CardContent sx={{ p: 3, bgcolor: '#FFFFFF' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                        <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: '#BBDEFB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <s.Icon sx={{ color: '#1976D2', fontSize: 22 }} />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 500, color: '#1C1B1F' }}>{s.title}</Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: '#49454F', lineHeight: 1.6 }}>{s.description}</Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* Stats row — MD3 tonal surface containers */}
      <Box sx={{ bgcolor: '#E3F2FD', py: 8 }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto', px: 3 }}>
          <Grid container spacing={2.5}>
            {stats.map((s, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={s.label}>
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Paper elevation={0} sx={{ borderRadius: '28px', bgcolor: '#BBDEFB', py: 4, px: 3, textAlign: 'center', border: 'none' }}>
                    <Box sx={{ width: 52, height: 52, borderRadius: '16px', bgcolor: '#1976D2', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2 }}>
                      <s.Icon sx={{ color: 'white', fontSize: 26 }} />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#0D47A1', mb: 0.5 }}>{s.number}</Typography>
                    <Typography variant="body2" sx={{ color: '#1565C0' }}>{s.label}</Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* Testimonial — MD3 style */}
      <Box sx={{ py: 10, px: 3 }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto' }}>
          <Box sx={{ mb: 6, textAlign: 'center' }}>
            <Typography variant="overline" sx={{ color: '#1976D2', letterSpacing: 3, fontWeight: 600 }}>Depoimentos</Typography>
            <Typography variant="h3" sx={{ fontWeight: 400, color: '#1C1B1F', mt: 0.5, fontSize: { xs: '2rem', md: '2.5rem' } }}>O que dizem nossos pacientes</Typography>
          </Box>
          <Grid container spacing={2.5}>
            {[
              { name: 'Ana Souza', text: 'O tratamento foi incrível. Profissionais atenciosos e ambiente super moderno. Recomendo muito!' },
              { name: 'Carlos Lima', text: 'Fiz meu implante aqui e o resultado superou todas as expectativas. Tecnologia de ponta e muito cuidado.' },
              { name: 'Mariana Costa', text: 'Minha filha ama vir ao dentista! A equipe de odontopediatria é maravilhosa, muito didática e carinhosa.' },
            ].map((t, i) => (
              <Grid size={{ xs: 12, md: 4 }} key={t.name}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Paper elevation={1} sx={{ borderRadius: '28px', p: 3.5, height: '100%', bgcolor: '#FFFFFF' }}>
                    <FormatQuoteIcon sx={{ color: '#90CAF9', fontSize: 36, mb: 1.5 }} />
                    <Typography variant="body1" sx={{ color: '#49454F', lineHeight: 1.7, mb: 2.5, fontStyle: 'italic' }}>"{t.text}"</Typography>
                    <Divider sx={{ mb: 2, bgcolor: '#BBDEFB' }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#BBDEFB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ color: '#1976D2', fontWeight: 700 }}>{t.name[0]}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" sx={{ color: '#1C1B1F', fontWeight: 500 }}>{t.name}</Typography>
                        <Box sx={{ display: 'flex', gap: 0.25 }}>
                          {[...Array(5)].map((_, j) => <StarIcon key={j} sx={{ color: '#1976D2', fontSize: 14 }} />)}
                        </Box>
                      </Box>
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* Gallery */}
      <Box sx={{ bgcolor: '#E3F2FD', py: 10, px: 3 }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto' }}>
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography variant="overline" sx={{ color: '#1976D2', letterSpacing: 3, fontWeight: 600 }}>Nossa Estrutura</Typography>
            <Typography variant="h3" sx={{ fontWeight: 400, color: '#1C1B1F', mt: 0.5, fontSize: { xs: '2rem', md: '2.5rem' } }}>Ambiente moderno e acolhedor</Typography>
          </Box>
          <Grid container spacing={2}>
            {galleryImages.map((img, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={i}>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Box sx={{ borderRadius: '28px', overflow: 'hidden', aspectRatio: '1', '&:hover img': { transform: 'scale(1.05)' }, boxShadow: '0 1px 2px rgba(0,0,0,0.3), 0 2px 6px 2px rgba(25,118,210,0.1)' }}>
                    <img src={img.url} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .5s', display: 'block' }} />
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* MD3 CTA banner */}
      <Box sx={{ py: 12, px: 3, background: 'linear-gradient(135deg, #1976D2 0%, #1565C0 100%)' }}>
        <Box sx={{ maxWidth: 640, mx: 'auto', textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 400, color: 'white', mb: 2, fontSize: { xs: '2rem', md: '2.75rem' } }}>
            Pronto para transformar<br />seu sorriso?
          </Typography>
          <Typography sx={{ color: '#90CAF9', mb: 4, lineHeight: 1.7 }}>Agende sua avaliação e descubra o tratamento ideal para você. Resposta em minutos.</Typography>
          <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={onWhatsApp}
            sx={{ bgcolor: '#BBDEFB', color: '#0D47A1', '&:hover': { bgcolor: 'white' }, py: 1.75, px: 5, fontWeight: 700, fontSize: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
            Agendar pelo WhatsApp
          </Button>
        </Box>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: '#1C1B1F', py: 6, px: 4 }}>
        <Box sx={{ maxWidth: '80rem', mx: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#1976D2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ToothIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 500, color: '#E6E1E5' }}>Clínica Odontológica Parnaíba</Typography>
              <Typography variant="caption" sx={{ color: '#938F99' }}>Material Design 3 · CRO-SP Registrada</Typography>
            </Box>
          </Box>
          <Typography variant="caption" sx={{ color: '#938F99' }}>© 2024 Todos os direitos reservados.</Typography>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────
function App() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>('bento')
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleWhatsAppClick = () => {
    const msg = encodeURIComponent('Olá! Gostaria de agendar uma avaliação odontológica.')
    window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank')
  }

  const themes: { id: ThemeId; name: string; desc: string; Icon: typeof GridViewIcon; color: string }[] = [
    { id: 'bento',     name: 'Bento Grid',        desc: 'Moderno e organizado',    Icon: GridViewIcon,  color: '#22c55e' },
    { id: 'glass',     name: 'Glassmorphism',      desc: 'Translúcido e vibrante',  Icon: BlurOnIcon,    color: '#7c3aed' },
    { id: 'corporate', name: 'Corporate Trust',    desc: 'Sóbrio e confiável',      Icon: BusinessIcon,  color: '#2563eb' },
    { id: 'organic',   name: 'Organic Wellness',   desc: 'Natural e acolhedor',     Icon: SpaIcon,       color: '#4a7c59' },
    { id: 'material',  name: 'Material Designer',  desc: 'Material Design 3 (You)', Icon: ColorLensIcon, color: '#1976D2' },
  ]

  return (
    <>
      {/* Floating toggle */}
      <Button
        onClick={() => setDrawerOpen(true)}
        startIcon={<PaletteIcon />}
        sx={{
          position: 'fixed', left: 20, top: 20, zIndex: 1300,
          bgcolor: 'rgba(255,255,255,0.92)', color: '#374151',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(0,0,0,0.1)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          borderRadius: '50px', px: 2.5, py: 1.25,
          fontWeight: 600, fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
          '&:hover': { bgcolor: 'white', transform: 'scale(1.04)' }, transition: 'all .2s',
          textTransform: 'none',
        }}
      >
        Estilos
      </Button>

      {/* Theme Drawer */}
      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 320, p: 3, borderRadius: '0 20px 20px 0' } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>Estilos Visuais</Typography>
          <IconButton onClick={() => setDrawerOpen(false)} size="small"><CloseIcon /></IconButton>
        </Box>
        <List disablePadding>
          {themes.map((t) => (
            <ListItemButton key={t.id} onClick={() => { setActiveTheme(t.id); setDrawerOpen(false) }}
              sx={{
                mb: 1, borderRadius: '16px', border: '2px solid',
                borderColor: activeTheme === t.id ? t.color : '#f3f4f6',
                bgcolor: activeTheme === t.id ? t.color + '18' : '#f9fafb',
                '&:hover': { bgcolor: activeTheme === t.id ? t.color + '22' : '#f3f4f6' },
              }}>
              <Box sx={{ width: 36, height: 36, borderRadius: '10px', bgcolor: activeTheme === t.id ? t.color : '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                <t.Icon sx={{ fontSize: 20, color: activeTheme === t.id ? 'white' : '#9ca3af' }} />
              </Box>
              <ListItemText
                primary={t.name}
                secondary={t.desc}
                primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem', color: '#111827' }}
                secondaryTypographyProps={{ fontSize: '0.75rem', color: '#6b7280' }}
              />
              {activeTheme === t.id && <CheckIcon sx={{ color: t.color, fontSize: 18 }} />}
            </ListItemButton>
          ))}
        </List>
        <Paper elevation={0} sx={{ mt: 3, p: 2.5, bgcolor: '#f9fafb', borderRadius: '12px' }}>
          <Typography variant="caption" sx={{ color: '#9ca3af', lineHeight: 1.6, display: 'block' }}>
            Cada estilo representa uma personalidade visual distinta para o seu site.
          </Typography>
        </Paper>
      </Drawer>

      {/* Theme content */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTheme} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {activeTheme === 'bento'     && <BentoTheme     onWhatsApp={handleWhatsAppClick} />}
          {activeTheme === 'glass'     && <GlassTheme     onWhatsApp={handleWhatsAppClick} />}
          {activeTheme === 'corporate' && <CorporateTheme onWhatsApp={handleWhatsAppClick} />}
          {activeTheme === 'organic'   && <OrganicTheme   onWhatsApp={handleWhatsAppClick} />}
          {activeTheme === 'material'  && <MaterialTheme  onWhatsApp={handleWhatsAppClick} />}
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default App
