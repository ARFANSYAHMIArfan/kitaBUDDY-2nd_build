import React from 'react';

export enum AppView {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  DEFINITION = 'DEFINITION',
  AWARENESS_VIDEO = 'AWARENESS_VIDEO',
  TIPS = 'TIPS',
  SONG = 'SONG',
  GAMES = 'GAMES',
  POSTERS = 'POSTERS',
  PLEDGE = 'PLEDGE',
  CHAT_BUDI = 'CHAT_BUDI',
  SOS = 'SOS',
  LEGAL = 'LEGAL',
  REPORT = 'REPORT',
  FORUM = 'FORUM'
}

export interface MenuItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  view: AppView;
  colorClass: string;
  isExternal?: boolean;
  externalUrl?: string;
}