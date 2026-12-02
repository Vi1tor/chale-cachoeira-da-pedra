import React from 'react';
import { Clock, Wifi, ShieldAlert, Waves, Flame, Fish, Backpack, Briefcase, MapPin, Coffee, Compass, UtensilsCrossed, LucideIcon } from 'lucide-react';
import {
  CheckinContent, CafeContent, WifiContent, RegrasContent, RioContent, FogueiraContent,
  PescaContent, LevarContent, EsquecidosContent, PasseiosContent, DeliveryContent, LocalizacaoContent
} from './content';

// Fotos de exemplo: troque pelas fotos reais dos chalés (mesmos nomes de arquivo em /public/gallery).
export const GALLERY_IMAGES: string[] = [
  '/gallery/foto-1.jpg',
  '/gallery/foto-2.jpg',
  '/gallery/foto-3.jpg',
  '/gallery/foto-4.jpg',
];

export interface CategoryData { id: string; title: string; icon: LucideIcon; content: React.ReactNode; highlight?: boolean; }

export const CATEGORIES: CategoryData[] = [
  { id: 'checkin', title: 'Check-in e Check-out', icon: Clock, content: <CheckinContent /> },
  { id: 'cafe', title: 'Café da Manhã', icon: Coffee, content: <CafeContent /> },
  { id: 'wifi', title: 'Wi-Fi', icon: Wifi, content: <WifiContent /> },
  { id: 'regras', title: 'Regras da Casa', icon: ShieldAlert, content: <RegrasContent /> },
  { id: 'rio', title: 'Rio e Poço Natural', icon: Waves, content: <RioContent /> },
  { id: 'fogueira', title: 'Fogueira', icon: Flame, content: <FogueiraContent /> },
  { id: 'pesca', title: 'Pesca com Mosca', icon: Fish, content: <PescaContent /> },
  { id: 'levar', title: 'O que Levar', icon: Backpack, content: <LevarContent /> },
  { id: 'esquecidos', title: 'Objetos Esquecidos', icon: Briefcase, content: <EsquecidosContent /> },
  { id: 'passeios', title: 'Passeios', icon: Compass, content: <PasseiosContent /> },
  { id: 'delivery', title: 'Onde Comer e Mercado', icon: UtensilsCrossed, content: <DeliveryContent /> },
  { id: 'localizacao', title: 'Como Chegar', icon: MapPin, content: <LocalizacaoContent />, highlight: true },
];
