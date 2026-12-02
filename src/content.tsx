import React, { useState } from 'react';
import { Copy, AlertTriangle, AlertCircle, Info, Check, Ban, MapPin, Compass, MessageCircle, Sparkles } from 'lucide-react';

const WHATSAPP = 'https://wa.me/5535999619467';

/** Etiqueta para informações de exemplo, que serão trocadas pelas reais. */
function Exemplo() {
  return <span className="ml-2 align-middle inline-block text-[10px] font-semibold uppercase tracking-wider text-accent-600 bg-accent-500/15 px-1.5 py-0.5 rounded">exemplo</span>;
}

function ClockIcon() {
  return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>);
}

function GoogleMapsIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.527 4.799c1.212 2.608.937 5.678-.405 8.173-1.101 2.047-2.744 3.74-4.098 5.614-.619.858-1.244 1.75-1.669 2.727-.141.325-.263.658-.383.992-.121.333-.224.673-.34 1.008-.109.314-.236.684-.627.687h-.007c-.466-.001-.579-.53-.695-.887-.284-.874-.581-1.713-1.019-2.525-.51-.944-1.145-1.817-1.79-2.671L19.527 4.799zM8.545 7.705l-3.959 4.707c.724 1.54 1.821 2.863 2.871 4.18.247.31.494.622.737.936l4.984-5.925-.029.01c-1.741.601-3.691-.291-4.392-1.987a3.377 3.377 0 0 1-.209-.716c-.063-.437-.077-.761-.004-1.198l.001-.007zM5.492 3.149l-.003.004c-1.947 2.466-2.281 5.88-1.117 8.77l4.785-5.689-.058-.05-3.607-3.035zM14.661.436l-3.838 4.563a.295.295 0 0 1 .027-.01c1.6-.551 3.403.15 4.22 1.626.176.319.323.683.377 1.045.068.446.085.773.012 1.22l-.003.016 3.836-4.561A8.382 8.382 0 0 0 14.67.439l-.009-.003zM9.466 5.868L14.162.285l-.047-.012A8.31 8.31 0 0 0 11.986 0a8.439 8.439 0 0 0-6.169 2.766l-.016.018 3.665 3.084z" />
    </svg>
  );
}

function WazeIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.218 0C9.915 0 6.835 1.49 4.723 4.148c-1.515 1.913-2.31 4.272-2.31 6.706v1.739c0 .894-.62 1.738-1.862 1.813-.298.025-.547.224-.547.522-.05.82.82 2.31 2.012 3.502.82.844 1.788 1.515 2.832 2.036a3 3 0 0 0 2.955 3.528 2.966 2.966 0 0 0 2.931-2.385h2.509c.323 1.689 2.086 2.856 3.974 2.21 1.64-.546 2.36-2.409 1.763-3.924a12.84 12.84 0 0 0 1.838-1.465 10.73 10.73 0 0 0 3.18-7.65c0-2.882-1.118-5.589-3.155-7.625A10.899 10.899 0 0 0 13.218 0zm0 1.217c2.558 0 4.967.994 6.78 2.807a9.525 9.525 0 0 1 2.807 6.78A9.526 9.526 0 0 1 20 17.585a9.647 9.647 0 0 1-6.78 2.807h-2.46a3.008 3.008 0 0 0-2.93-2.41 3.03 3.03 0 0 0-2.534 1.367v.024a8.945 8.945 0 0 1-2.41-1.788c-.844-.844-1.316-1.614-1.515-2.11a2.858 2.858 0 0 0 1.441-.846 2.959 2.959 0 0 0 .795-2.036v-1.789c0-2.11.696-4.197 2.012-5.861 1.863-2.385 4.62-3.726 7.6-3.726zm-2.41 5.986a1.192 1.192 0 0 0-1.191 1.192 1.192 1.192 0 0 0 1.192 1.193A1.192 1.192 0 0 0 12 8.395a1.192 1.192 0 0 0-1.192-1.192zm7.204 0a1.192 1.192 0 0 0-1.192 1.192 1.192 1.192 0 0 0 1.192 1.193 1.192 1.192 0 0 0 1.192-1.193 1.192 1.192 0 0 0-1.192-1.192zm-7.377 4.769a.596.596 0 0 0-.546.845 4.813 4.813 0 0 0 4.346 2.757 4.77 4.77 0 0 0 4.347-2.757.596.596 0 0 0-.547-.845h-.025a.561.561 0 0 0-.521.348 3.59 3.59 0 0 1-3.254 2.061 3.591 3.591 0 0 1-3.254-2.061.64.64 0 0 0-.546-.348z" />
    </svg>
  );
}

function WhatsAppButton({ label }: { label: string }) {
  return (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-primary-900 text-white py-4 px-5 rounded-xl font-medium shadow-sm hover:bg-primary-800 transition-colors">
      <MessageCircle className="w-5 h-5" /> {label}
    </a>
  );
}

export function CheckinContent() {
  return (
    <div className="space-y-6 text-text-main leading-relaxed">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <h3 className="font-serif text-lg text-primary-900 mb-3 flex items-center gap-2"><ClockIcon /> Horários <Exemplo /></h3>
        <ul className="space-y-3">
          <li className="flex gap-3"><span className="font-semibold text-primary-800">Check-in:</span> A partir das 14h.</li>
          <li className="flex gap-3"><span className="font-semibold text-primary-800">Check-out:</span> Até às 12h.</li>
        </ul>
      </div>
      <div className="bg-surface-100 p-4 rounded-xl text-sm flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
        <p><span className="font-medium block mb-1">Chegando à noite?</span>Avise pelo WhatsApp o horário previsto de chegada para recebermos você com tudo pronto.</p>
      </div>
    </div>
  );
}

const CAFE_ITENS = ['Café', 'Leite', 'Suco natural', 'Pão caseiro', 'Bolo', 'Pão de queijo', 'Frutas', 'Queijo minas', 'Manteiga', 'Geleia'];

export function CafeContent() {
  return (
    <div className="space-y-6 text-text-main">
      <div className="bg-surface-100 p-4 rounded-xl text-sm flex items-start gap-3">
        <ClockIcon /><span>Café da manhã servido das <strong>8h às 10h</strong>. <Exemplo /></span>
      </div>
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <h3 className="font-serif text-lg text-primary-900 mb-4">O que tem no café <Exemplo /></h3>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
          {CAFE_ITENS.map(item => (<li key={item} className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-emerald-600 flex-shrink-0" /><span>{item}</span></li>))}
        </ul>
      </div>
    </div>
  );
}

export function WifiContent() {
  const [copied, setCopied] = useState(false);
  const rede = 'Cachoeira da Pedra';
  const senha = 'natureza2026';
  const handleCopy = () => { navigator.clipboard.writeText(senha); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="space-y-6 text-text-main">
      <div className="bg-white p-6 rounded-xl border border-surface-200 shadow-sm space-y-5">
        <div>
          <p className="text-sm text-text-muted mb-1 uppercase tracking-wider font-medium">Rede Wi-Fi <Exemplo /></p>
          <p className="text-lg font-semibold text-primary-900">{rede}</p>
        </div>
        <div>
          <p className="text-sm text-text-muted mb-1 uppercase tracking-wider font-medium">Senha</p>
          <div className="flex items-center justify-between bg-surface-50 p-3 rounded-lg border border-surface-200">
            <span className="font-mono text-lg tracking-wider text-text-main">{senha}</span>
            <button onClick={handleCopy} className="flex items-center justify-center w-10 h-10 rounded-md bg-white border border-surface-200 text-primary-800 hover:bg-surface-100 transition-colors shadow-sm" aria-label="Copiar senha">
              {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          {copied && <p className="text-xs text-emerald-600 font-medium mt-2 text-right">Senha copiada!</p>}
        </div>
      </div>
      <div className="bg-surface-100 p-4 rounded-xl text-sm flex items-start gap-3">
        <Info className="w-5 h-5 text-primary-700 flex-shrink-0 mt-0.5" />
        <p>O sinal de celular pode oscilar na região. Use o Wi-Fi para mensagens e chamadas.</p>
      </div>
    </div>
  );
}

export function RegrasContent() {
  return (
    <div className="space-y-4 text-text-main">
      <p className="text-sm text-text-muted text-center">Regras de exemplo, ajustadas com as regras reais da casa. <Exemplo /></p>
      <div className="bg-white p-5 rounded-xl border-l-4 border-l-red-500 shadow-sm flex gap-4 items-start">
        <Ban className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
        <div><h4 className="font-semibold text-gray-900 mb-1">Proibido Fumar</h4><p className="text-sm">Não é permitido fumar dentro dos chalés.</p></div>
      </div>
      <div className="bg-white p-5 rounded-xl border-l-4 border-l-orange-400 shadow-sm flex gap-4 items-start">
        <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
        <div><h4 className="font-semibold text-gray-900 mb-1">Silêncio</h4><p className="text-sm">A partir das 22h, para todos curtirem a tranquilidade da natureza.</p></div>
      </div>
      <div className="bg-white p-5 rounded-xl border-l-4 border-l-primary-700 shadow-sm flex gap-4 items-start">
        <Info className="w-6 h-6 text-primary-700 flex-shrink-0 mt-0.5" />
        <div><h4 className="font-semibold text-gray-900 mb-1">Pets</h4><p className="text-sm">Consulte antes da reserva.</p></div>
      </div>
      <div className="bg-white p-5 rounded-xl border-l-4 border-l-emerald-500 shadow-sm flex gap-4 items-start">
        <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
        <div><h4 className="font-semibold text-gray-900 mb-1">Cuide da Natureza</h4><p className="text-sm">Leve seu lixo de volta das trilhas, do rio e das cachoeiras.</p></div>
      </div>
    </div>
  );
}

export function RioContent() {
  return (
    <div className="space-y-6 text-text-main leading-relaxed">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <p className="mb-3">O <strong>Rio Aiuruoca</strong> passa dentro da propriedade e forma um <strong>poço natural</strong> ótimo para banho.</p>
        <p className="text-sm text-text-muted">A água é bem gelada o ano todo, um banho revigorante depois da trilha.</p>
      </div>
      <div className="bg-red-50 border border-red-200 p-5 rounded-xl shadow-sm flex gap-4 items-start">
        <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold text-red-800 uppercase tracking-wide text-sm mb-1">Segurança</h4>
          <ul className="text-red-700 text-sm space-y-1">
            <li>• Em dias de chuva o rio pode subir rápido. Evite o banho.</li>
            <li>• Crianças sempre acompanhadas de um adulto.</li>
            <li>• Cuidado com as pedras molhadas e escorregadias.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function FogueiraContent() {
  return (
    <div className="space-y-6 text-text-main leading-relaxed">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <p className="mb-3">Nas noites frias da serra, a <strong>fogueira</strong> é programa obrigatório!</p>
        <p className="text-sm">Fale com a gente pelo WhatsApp para combinar a lenha e o horário. <Exemplo /></p>
      </div>
      <div className="bg-surface-100 p-4 rounded-xl text-sm flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
        <p>Antes de dormir, certifique-se de que o fogo está totalmente apagado.</p>
      </div>
      <WhatsAppButton label="Combinar a fogueira" />
    </div>
  );
}

export function PescaContent() {
  return (
    <div className="space-y-6 text-text-main leading-relaxed">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <p className="mb-3">A região da Cachoeira da Pedra é conhecida entre praticantes de <strong>pesca com mosca (fly fishing)</strong>, com o Rio Aiuruoca passando pela propriedade.</p>
        <p className="text-sm text-text-muted">Pergunte as melhores dicas, pontos e épocas para pescar.</p>
      </div>
      <WhatsAppButton label="Pedir dicas de pesca" />
    </div>
  );
}

const LEVAR = [
  { t: 'Agasalho', d: 'As noites na serra são frias, mesmo no verão.' },
  { t: 'Compras do mercado', d: 'Os chalés ficam afastados do centro de Itamonte. Vale chegar com o básico.' },
  { t: 'Dinheiro trocado', d: 'Para a entrada da cachoeira e pequenos comércios.' },
  { t: 'Calçado para trilha', d: 'E roupa de banho para o rio e as cachoeiras.' },
  { t: 'Repelente e lanterna', d: 'Para curtir as noites ao ar livre.' },
];

export function LevarContent() {
  return (
    <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
      <ul className="divide-y divide-surface-100">
        {LEVAR.map(({ t, d }) => (
          <li key={t} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <span><strong className="block text-primary-900">{t}</strong><span className="text-sm text-text-muted">{d}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EsquecidosContent() {
  return (
    <div className="space-y-6 text-text-main">
      <div className="bg-white p-6 rounded-xl border border-surface-200 shadow-sm text-center">
        <div className="w-16 h-16 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-4"><AlertCircle className="w-8 h-8 text-accent-600" /></div>
        <h3 className="font-serif text-xl text-primary-900 mb-4">Antes de ir embora, dê uma última conferida!</h3>
        <p className="text-text-muted mb-4">Confira gavetas, banheiro, carregadores e roupas de banho no varal.</p>
        <p className="font-medium text-primary-800">Verifique suas malas e faça uma excelente viagem de volta!</p>
      </div>
    </div>
  );
}

const PASSEIOS = [
  { name: 'Cachoeira da Pedra', info: 'Pertinho dos chalés. Entrada cobrada à parte.' },
  { name: 'Cachoeira da Fragária', info: 'A cerca de 4 km.' },
  { name: 'Parque Nacional do Itatiaia (parte alta)', info: 'Agulhas Negras. Confira horários e regras de acesso.' },
];

export function PasseiosContent() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <ul className="divide-y divide-surface-100">
          {PASSEIOS.map(({ name, info }) => (
            <li key={name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <Compass className="w-5 h-5 text-primary-700 flex-shrink-0 mt-0.5" />
              <span><span className="block text-text-main font-medium">{name}</span><span className="text-sm text-text-muted">{info}</span></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-surface-100 p-4 rounded-xl text-sm flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
        <p>Quer um roteiro do seu jeito? Chame a gente e indicamos os melhores passeios para o seu tempo de estadia.</p>
      </div>
    </div>
  );
}

export function DeliveryContent() {
  return (
    <div className="space-y-6 text-text-main">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
        <p className="mb-2">Aqui entram os restaurantes, deliverys e mercados que vocês indicam aos hóspedes, com telefone para ligar direto. <Exemplo /></p>
        <p className="text-sm text-text-muted">Enquanto isso, peça nossas indicações pelo WhatsApp.</p>
      </div>
      <WhatsAppButton label="Pedir indicações" />
    </div>
  );
}

export function LocalizacaoContent() {
  const lat = -22.300847;
  const lng = -44.6990028;
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Chal%C3%A9s+Cachoeira+da+Pedra+Itamonte+MG';
  const wazeUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  return (
    <div className="space-y-6 text-text-main">
      <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm flex items-start gap-3">
        <MapPin className="w-5 h-5 text-primary-700 flex-shrink-0 mt-0.5" />
        <div><h3 className="font-serif text-lg text-primary-900 mb-1">Chalés Cachoeira da Pedra</h3><p className="text-sm text-text-muted">Distrito da Cachoeira da Pedra, Itamonte, MG</p></div>
      </div>
      <div className="bg-surface-100 p-4 rounded-xl text-sm flex items-start gap-3">
        <Info className="w-5 h-5 text-primary-700 flex-shrink-0 mt-0.5" />
        <p>Logo após a <strong>igreja do distrito</strong>, a estrada se divide: pegue o caminho da <strong>direita</strong>, que leva até os chalés.</p>
      </div>
      <div className="rounded-xl overflow-hidden border border-surface-200 shadow-sm">
        <iframe title="Mapa - Chalés Cachoeira da Pedra" src={embedUrl} className="w-full h-56 md:h-80" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-primary-900 text-white py-4 px-5 rounded-xl font-medium shadow-sm hover:bg-primary-800 transition-colors">
          <GoogleMapsIcon className="w-5 h-5" /> Abrir no Google Maps
        </a>
        <a href={wazeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white text-primary-900 py-4 px-5 rounded-xl font-medium border border-surface-200 shadow-sm hover:bg-surface-100 transition-colors">
          <WazeIcon className="w-5 h-5 text-[#33CCFF]" /> Abrir no Waze
        </a>
      </div>
      <p className="text-xs text-text-muted text-center">O sinal de celular pode oscilar na região: abra a rota antes de sair.</p>
    </div>
  );
}
